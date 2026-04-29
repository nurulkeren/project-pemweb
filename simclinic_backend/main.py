from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import create_engine, text
from datetime import date

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATABASE_URL = "postgresql://postgres:akunurul@localhost:5432/klinik_db"
engine = create_engine(DATABASE_URL)


# =========================
# MODEL PASIEN
# =========================
class Patient(BaseModel):
    name: str
    birth_date: str
    gender: str
    phone: str
    nik: str
    address: str


# =========================
# MODEL KUNJUNGAN
# =========================
class Visit(BaseModel):
    no_rm: str
    visit_date: date
    complaint: str
    doctor_name: str
    guarantor: str = "Pribadi"

class Payment(BaseModel):
    visit_id: int
    consultation_fee: int
    medicine_fee: int
    payment_method: str = "Cash"

class Examination(BaseModel):
    visit_id: int
    complaint: str
    diagnosis: str
    treatment: str
    notes: str | None = None


@app.get("/")
def root():
    return {"message": "SimClinic API is running"}


# =========================
# CREATE PATIENT
# =========================
@app.post("/patients")
def create_patient(patient: Patient):
    with engine.connect() as conn:

        # Ambil no_rm terakhir
        result = conn.execute(text("""
            SELECT no_rm FROM patients
            ORDER BY id DESC
            LIMIT 1
        """)).fetchone()

        if result and result[0]:
            last_number = int(result[0][2:])
            new_number = last_number + 1
        else:
            new_number = 1

        new_no_rm = f"RM{new_number:04d}"

        conn.execute(text("""
            INSERT INTO patients (no_rm, name, birth_date, gender, phone, nik, address)
            VALUES (:no_rm, :name, :birth_date, :gender, :phone, :nik, :address)
        """), {
            "no_rm": new_no_rm,
            **patient.dict()
        })

        conn.commit()

    return {"message": "Patient created", "no_rm": new_no_rm}
# =========================
# UPDATE PATIENT
# =========================
@app.put("/patients/{patient_id}")
def update_patient(patient_id: int, patient: Patient):
    with engine.connect() as conn:
        result = conn.execute(text("""
            UPDATE patients
            SET name = :name,
                birth_date = :birth_date,
                gender = :gender,
                phone = :phone,
                nik = :nik,
                address = :address
            WHERE id = :patient_id
        """), {
            "patient_id": patient_id,
            **patient.dict()
        })

        conn.commit()

        if result.rowcount == 0:
            return {"error": "Patient not found"}

    return {"message": "Patient updated successfully"}
# =========================
# DELETE PATIENT
# =========================
@app.delete("/patients/{patient_id}")
def delete_patient(patient_id: int):
    with engine.connect() as conn:
        result = conn.execute(text("""
            DELETE FROM patients
            WHERE id = :patient_id
        """), {"patient_id": patient_id})

        conn.commit()

        if result.rowcount == 0:
            return {"error": "Patient not found"}

    return {"message": "Patient deleted successfully"}

# =========================
# CREATE VISIT
# =========================
@app.post("/visits")
def create_visit(visit: Visit):
    with engine.connect() as conn:
        conn.execute(text("""
            INSERT INTO visits (no_rm, visit_date, complaint, doctor_name, guarantor)
            VALUES (:no_rm, :visit_date, :complaint, :doctor_name, :guarantor)
        """), visit.dict())

        conn.commit()

    return {"message": "Visit created successfully"}


# =========================
# GET ALL PATIENTS
# =========================
@app.get("/patients")
def get_patients():
    with engine.connect() as conn:
        result = conn.execute(text("SELECT * FROM patients ORDER BY id ASC"))
        return [dict(row._mapping) for row in result]


# =========================
# GET ALL VISITS
# =========================
@app.get("/visits")
def get_visits():
    with engine.connect() as conn:
        result = conn.execute(text("SELECT * FROM visits ORDER BY id ASC"))
        return [dict(row._mapping) for row in result]
# =========================
# GET VISITS BY NO_RM
# =========================
@app.get("/visits/{no_rm}")
def get_visits_by_patient(no_rm: str):
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT v.id, v.visit_date, v.complaint, v.doctor_name, v.guarantor
            FROM visits v
            WHERE v.no_rm = :no_rm
            ORDER BY v.visit_date DESC
        """), {"no_rm": no_rm})

        visits = [dict(row._mapping) for row in result]

    return visits
# =========================
# MODEL RESEP
# =========================
class Prescription(BaseModel):
    visit_id: int
    medicine_name: str
    dosage: str
    quantity: int
    notes: str | None = None
# =========================
# CREATE PRESCRIPTION
# =========================
@app.post("/prescriptions")
def create_prescription(prescription: Prescription):
    with engine.connect() as conn:
        conn.execute(text("""
            INSERT INTO prescriptions (visit_id, medicine_name, dosage, quantity, notes)
            VALUES (:visit_id, :medicine_name, :dosage, :quantity, :notes)
        """), prescription.dict())

        conn.commit()

    return {"message": "Prescription created successfully"}
# =========================
# GET PRESCRIPTIONS BY VISIT
# =========================
@app.get("/prescriptions/{visit_id}")
def get_prescriptions_by_visit(visit_id: int):
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT * FROM prescriptions
            WHERE visit_id = :visit_id
        """), {"visit_id": visit_id})

        return [dict(row._mapping) for row in result]
# =========================
# MODEL PAYMENT
# =========================
class Payment(BaseModel):
    visit_id: int
    consultation_fee: int
    medicine_fee: int
    payment_method: str | None = "Cash"
# =========================
# CREATE PAYMENT
# =========================
from fastapi import HTTPException

@app.post("/payments")
def create_payment(payment: Payment):
    total = payment.consultation_fee + payment.medicine_fee

    with engine.connect() as conn:

        # 🔍 CEK APAKAH PAYMENT SUDAH ADA
        existing = conn.execute(text("""
            SELECT id FROM payments WHERE visit_id = :visit_id
        """), {"visit_id": payment.visit_id}).fetchone()

        if existing:
            raise HTTPException(
                status_code=400,
                detail="Payment untuk visit ini sudah ada"
            )

        conn.execute(text("""
            INSERT INTO payments 
            (visit_id, consultation_fee, medicine_fee, total_amount, payment_method)
            VALUES 
            (:visit_id, :consultation_fee, :medicine_fee, :total_amount, :payment_method)
        """), {
            "visit_id": payment.visit_id,
            "consultation_fee": payment.consultation_fee,
            "medicine_fee": payment.medicine_fee,
            "total_amount": total,
            "payment_method": payment.payment_method
        })

        conn.commit()

    return {
        "message": "Payment recorded successfully",
        "total_amount": total
    }
# =========================
# GET PAYMENT BY VISIT
# =========================
@app.get("/payments/{visit_id}")
def get_payment_by_visit(visit_id: int):
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT * FROM payments
            WHERE visit_id = :visit_id
        """), {"visit_id": visit_id})

        return [dict(row._mapping) for row in result]
# =========================
# GET PAYMENT DETAIL (JOIN)
# =========================
@app.get("/payment-detail/{visit_id}")
def get_payment_detail(visit_id: int):
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT 
                p.id AS payment_id,
                pa.name AS patient_name,
                v.visit_date,
                v.doctor_name,
                p.consultation_fee,
                p.medicine_fee,
                p.total_amount,
                p.payment_method
            FROM payments p
            JOIN visits v ON p.visit_id = v.id
            JOIN patients pa ON v.no_rm = pa.no_rm
            WHERE p.visit_id = :visit_id
        """), {"visit_id": visit_id})

        return [dict(row._mapping) for row in result]
    # =========================
# DAILY INCOME REPORT
# =========================
@app.get("/reports/daily/{report_date}")
def daily_report(report_date: date):
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT 
                COALESCE(SUM(total_amount), 0) AS total_income,
                COUNT(*) AS total_transactions
            FROM payments
            WHERE payment_date = :report_date
        """), {"report_date": report_date}).fetchone()

    return {
        "date": report_date,
        "total_income": result.total_income,
        "total_transactions": result.total_transactions
    }
# =========================
# MONTHLY INCOME REPORT
# =========================
@app.get("/reports/monthly/{year_month}")
def monthly_report(year_month: str):
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT 
                COALESCE(SUM(total_amount), 0) AS total_income,
                COUNT(*) AS total_transactions
            FROM payments
            WHERE TO_CHAR(payment_date, 'YYYY-MM') = :year_month
        """), {"year_month": year_month}).fetchone()

    return {
        "month": year_month,
        "total_income": result.total_income,
        "total_transactions": result.total_transactions
    }
# =========================
# INVOICE DETAIL
# =========================
@app.get("/invoice/{visit_id}")
def get_invoice(visit_id: int):
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT 
                pa.name AS patient_name,
                v.visit_date,
                v.doctor_name,
                p.consultation_fee,
                p.medicine_fee,
                p.total_amount,
                p.payment_method
            FROM payments p
            JOIN visits v ON p.visit_id = v.id
            JOIN patients pa ON v.no_rm = pa.no_rm
            WHERE p.visit_id = :visit_id
        """), {"visit_id": visit_id}).fetchone()

        if not result:
            return {"error": "Invoice not found"}

    return {
        "invoice": {
            "patient_name": result.patient_name,
            "visit_date": result.visit_date,
            "doctor_name": result.doctor_name,
            "consultation_fee": result.consultation_fee,
            "medicine_fee": result.medicine_fee,
            "total_amount": result.total_amount,
            "payment_method": result.payment_method
        }
    }
# =========================
# DASHBOARD SUMMARY
# =========================
from datetime import date

@app.get("/dashboard")
def dashboard():
    today = date.today()

    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT
                (SELECT COUNT(*) FROM patients) AS total_patients,
                (SELECT COUNT(*) FROM visits) AS total_visits,
                (SELECT COUNT(*) FROM payments) AS total_payments,
                (SELECT COALESCE(SUM(total_amount),0) FROM payments) AS total_income,
                (SELECT COALESCE(SUM(total_amount),0) 
                 FROM payments 
                 WHERE payment_date = :today) AS today_income
        """), {"today": today}).fetchone()

    return {
        "total_patients": result.total_patients,
        "total_visits": result.total_visits,
        "total_payments": result.total_payments,
        "total_income": result.total_income,
        "today_income": result.today_income
    }

@app.post("/examinations")
def create_examination(exam: Examination):
    with engine.connect() as conn:
        conn.execute(text("""
            INSERT INTO examinations
            (visit_id, complaint, diagnosis, treatment, notes)
            VALUES
            (:visit_id, :complaint, :diagnosis, :treatment, :notes)
        """), exam.dict())

        conn.commit()

    return {"message": "Pemeriksaan berhasil disimpan"}
@app.get("/examinations/{visit_id}")
def get_examination(visit_id: int):
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT * FROM examinations WHERE visit_id = :visit_id
        """), {"visit_id": visit_id}).fetchone()

        if not result:
            return None

        return dict(result._mapping)
@app.get("/visits-status")
def get_visits_with_status():
    with engine.connect() as conn:
        result = conn.execute(text("""
            SELECT
              v.*,
              CASE
                WHEN p.id IS NOT NULL THEN 'Sudah Dibayar'
                WHEN e.id IS NOT NULL THEN 'Sudah Diperiksa'
                ELSE 'Belum Diperiksa'
              END AS status
            FROM visits v
            LEFT JOIN examinations e ON v.id = e.visit_id
            LEFT JOIN payments p ON v.id = p.visit_id
            ORDER BY v.id ASC
        """))

        return [dict(row._mapping) for row in result]
@app.get("/doctors")
def get_doctors():
    with engine.connect() as conn:
        result = conn.execute(text("SELECT * FROM doctors"))
        doctors = []

        for row in result:
            doctors.append({
                "id": row.id,
                "nama_dokter": row.nama_dokter
            })

        return doctors
@app.post("/doctors")
def add_doctor(nama_dokter: str):
    with engine.connect() as conn:
        conn.execute(
            text("INSERT INTO doctors (nama_dokter) VALUES (:nama_dokter)"),
            {"nama_dokter": nama_dokter}
        )
        conn.commit()

    return {"message": "Doctor added"}
@app.get("/medicines")
def get_medicines():
    with engine.connect() as conn:
        result = conn.execute(text("SELECT * FROM medicines"))
        medicines = []

        for row in result:
            medicines.append({
                "id": row.id,
                "nama_obat": row.nama_obat,
                "satuan": row.satuan,
                "harga_jual": row.harga_jual
            })

        return medicines
@app.get("/tariffs")
def get_tariffs():
    with engine.connect() as conn:
        result = conn.execute(text("SELECT * FROM tariffs"))
        tariffs = []

        for row in result:
            tariffs.append({
                "id": row.id,
                "nama_tindakan": row.nama_tindakan,
                "tarif": row.tarif
            })

        return tariffs