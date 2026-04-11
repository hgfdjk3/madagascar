export interface Alert {
    id: string;
    title: string;
    description: string;
    username: string;
    creationDate: string;
    emailAlerts: boolean;
}

export const MOCK_ALERTS: Alert[] = [
    {
        id: '1',
        title: 'חריגת נפח במאגר פיננסי',
        description: 'זיהוי חריגה מעבר ל-90% מהנפח המוקצה למאגר הראשי.',
        username: 'יוסי כהן',
        creationDate: '12/10/2023',
        emailAlerts: true,
    },
    {
        id: '2',
        title: 'כשל בסנכרון API חיצוני',
        description: 'שגיאת התחברות לשרת ה-API של ספק השירותים הלוגיסטיים.',
        username: 'דנה לוי',
        creationDate: '14/10/2023',
        emailAlerts: false,
    },
    {
        id: '3',
        title: 'כניסה לא מזוהה למערכת',
        description: 'ניסיון התחברות ממקור לא ידוע שזוהה על ידי מערכת האבטחה.',
        username: 'מערכת אוטומטית',
        creationDate: '15/10/2023',
        emailAlerts: true,
    },
    {
        id: '4',
        title: 'עדכון גרסת דאטהבייס',
        description: 'הודעה על שדרוג מתוכנן של בסיס הנתונים לגרסה 12.4.',
        username: 'רונית אברהם',
        creationDate: '18/10/2023',
        emailAlerts: false,
    },
    {
        id: '5',
        title: 'שינוי הרשאות משתמש קצה',
        description: 'עדכון הרשאות הגישה עבור מנהלי מחלקת שירות לקוחות.',
        username: 'אבי מלכה',
        creationDate: '20/10/2023',
        emailAlerts: true,
    },
    {
        id: '6',
        title: 'זיהוי עומס חריג בשרת ראשי',
        description: 'ניטור עומס מעבד מעל 95% למשך יותר מ-10 דקות רצופות.',
        username: 'מערכת ניטור',
        creationDate: '21/10/2023',
        emailAlerts: false,
    }
];
