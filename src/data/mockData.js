
/*
========================================
 ITF TAEKWONDO MANAGEMENT SYSTEM
 FRONTEND SAMPLE DATABASE
========================================

This is temporary demonstration data.
It is not a real database.
*/

export const academyInfo = {
    name: "ITF Taekwondo Academy",
    organization: "International Taekwon-Do Federation",
    location: "Main Training Center",
    contactEmail: "academy@example.com",
    contactPhone: "+251 900 000 000"
};

// ======================================
// STUDENT SAMPLE DATA
// ======================================

export const students = [
    {
        id: "STU001",
        firstName: "Abebe",
        lastName: "Kebede",
        gender: "Male",
        age: 18,
        phone: "+251900000001",
        beltRank: "White Belt",
        status: "Active",
        joinedDate: "2026-09-10"
    },
    {
        id: "STU002",
        firstName: "Mekdes",
        lastName: "Bekele",
        gender: "Female",
        age: 20,
        phone: "+251900000002",
        beltRank: "Yellow Belt",
        status: "Active",
        joinedDate: "2026-08-15"
    },
    {
        id: "STU003",
        firstName: "Dawit",
        lastName: "Tadesse",
        gender: "Male",
        age: 16,
        phone: "+251900000003",
        beltRank: "Green Belt",
        status: "Active",
        joinedDate: "2026-07-20"
    },
    {
        id: "STU004",
        firstName: "Hana",
        lastName: "Ali",
        gender: "Female",
        age: 19,
        phone: "+251900000004",
        beltRank: "Blue Belt",
        status: "Inactive",
        joinedDate: "2026-06-05"
    }
];

// ======================================
// INSTRUCTOR SAMPLE DATA
// ======================================

export const instructors = [
    {
        id: "INS001",
        name: "Mohammed Ali",
        beltRank: "Black Belt",
        specialization: "ITF Taekwondo",
        phone: "+251911000001",
        status: "Active"
    },
    {
        id: "INS002",
        name: "Abel Tesfaye",
        beltRank: "Black Belt",
        specialization: "Poomsae and Patterns",
        phone: "+251911000002",
        status: "Active"
    }
];

// ======================================
// ATTENDANCE SAMPLE DATA
// ======================================

export const attendanceRecords = [
    {
        id: "ATT001",
        studentId: "STU001",
        date: "2027-01-01",
        session: "Morning",
        status: "Present"
    },
    {
        id: "ATT002",
        studentId: "STU002",
        date: "2027-01-01",
        session: "Morning",
        status: "Present"
    },
    {
        id: "ATT003",
        studentId: "STU003",
        date: "2027-01-01",
        session: "Morning",
        status: "Absent"
    }
];

// ======================================
// PAYMENT SAMPLE DATA
// ======================================

export const payments = [
    {
        id: "PAY001",
        studentId: "STU001",
        amount: 500,
        currency: "ETB",
        paymentDate: "2027-01-01",
        paymentMethod: "Cash",
        status: "Paid"
    },
    {
        id: "PAY002",
        studentId: "STU002",
        amount: 500,
        currency: "ETB",
        paymentDate: "2027-01-01",
        paymentMethod: "Bank Transfer",
        status: "Paid"
    },
    {
        id: "PAY003",
        studentId: "STU003",
        amount: 500,
        currency: "ETB",
        paymentDate: "2027-01-01",
        paymentMethod: "Cash",
        status: "Pending"
    }
];

// ======================================
// TRAINING SCHEDULE SAMPLE DATA
// ======================================

export const trainingSessions = [
    {
        id: "TRN001",
        title: "Beginner Training",
        day: "Monday",
        time: "08:00 AM",
        instructorId: "INS001",
        level: "Beginner"
    },
    {
        id: "TRN002",
        title: "Intermediate Training",
        day: "Wednesday",
        time: "10:00 AM",
        instructorId: "INS002",
        level: "Intermediate"
    },
    {
        id: "TRN003",
        title: "Advanced Training",
        day: "Friday",
        time: "02:00 PM",
        instructorId: "INS001",
        level: "Advanced"
    }
];

// ======================================
// DASHBOARD STATISTICS
// ======================================

export function getDashboardStatistics() {
    const activeStudents = students.filter(
        student => student.status === "Active"
    ).length;

    const activeInstructors = instructors.filter(
        instructor => instructor.status === "Active"
    ).length;

    const presentToday = attendanceRecords.filter(
        record =>
            record.date === "2027-01-01" &&
            record.status === "Present"
    ).length;

    const totalPayments = payments
        .filter(payment => payment.status === "Paid")
        .reduce((total, payment) => total + payment.amount, 0);

    return {
        totalStudents: students.length,
        activeStudents,
        totalInstructors: instructors.length,
        activeInstructors,
        presentToday,
        totalPayments
    };
}
