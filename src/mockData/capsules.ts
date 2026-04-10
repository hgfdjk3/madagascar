export type CapsuleValueState = 'must' | 'must_not' | 'should';

export interface CapsuleValue {
  text: string;
  state: CapsuleValueState;
}

export interface Capsule {
    id: string;
    title: string;
    description: string;
    author: string;
    date: string;
    tags?: string[];
    values?: CapsuleValue[];
}

export const capsulesData: Capsule[] = [
    {
        id: '1',
        title: 'חריגת נפח במאגר פיננסי',
        description: 'זיהוי חריגה מעבר ל-90% מהנפח המוקצה למאגר הראשי.',
        author: 'יוסי כהן',
        date: '12/10/2023',
        values: [
            { text: 'פיננסי', state: 'must' },
            { text: 'חריגה', state: 'must_not' }
        ]
    },
    {
        id: '2',
        title: 'כשל בסנכרון API חיצוני',
        description: 'שגיאת התחברות לשרת ה-API של ספק השירותים הלוגיסטיים.',
        author: 'דנה לוי',
        date: '14/10/2023',
        values: [
            { text: 'כללי', state: 'should' },
            { text: 'תקלה', state: 'must_not' }
        ]
    },
    {
        id: '3',
        title: 'כניסה לא מזוהה למערכת',
        description: 'ניסיון התחברות ממקור לא ידוע שזוהה על ידי מערכת האבטחה.',
        author: 'מערכת אוטומטית',
        date: '15/10/2023',
    },
    {
        id: '4',
        title: 'עדכון גרסת דאטהבייס',
        description: 'הודעה על שדרוג מתוכנן של בסיס הנתונים לגרסה 12.4.',
        author: 'רונית אברהם',
        date: '18/10/2023',
    },
    {
        id: '5',
        title: 'שינוי הרשאות משתמש קצה',
        description: 'עדכון הרשאות הגישה עבור מנהלי מחלקת שירות לקוחות.',
        author: 'אבי מלכה',
        date: '20/10/2023',
    },
    {
        id: '6',
        title: 'זיהוי עומס חריג בשרת ראשי',
        description: 'ניטור עומס מעבד מעל 95% למשך יותר מ-10 דקות רצופות.',
        author: 'מערכת ניטור',
        date: '21/10/2023',
    }
];
