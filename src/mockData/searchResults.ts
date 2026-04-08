const COLUMNS_POOL = [
    'שם', 'קטגוריה', 'סטטוס', 'תיאור', 'כמות', 'מחיר', 'ציון', 'אחראי', 'מחלקה', 
    'מיקום', 'עדיפות', 'תאריך', 'שינוי אחרון', 'גרסה', 'סוג', 'משקל', 'נפח', 
    'טמפרטורה', 'לחות', 'מהירות', 'זמן', 'מרחק', 'דירוג', 'שייכות'
];

const VALUE_GENERATORS: Record<string, (i: number) => any> = {
    'שם': (i) => ['פריט א', 'פריט ב', 'פריט ג'][i % 3],
    'קטגוריה': () => ['כללי', 'טכני', 'לוגיסטי'][Math.floor(Math.random() * 3)],
    'סטטוס': () => ['פעיל', 'טיוטה', 'ארכיון'][Math.floor(Math.random() * 3)],
    'תיאור': (i) => `תיאור מפורט עבור רשומה מספר ${i + 1}`,
    'כמות': () => Math.floor(Math.random() * 1000),
    'מחיר': () => (Math.random() * 500).toFixed(2) + ' ₪',
    'ציון': () => (Math.random() * 10).toFixed(1),
    'אחראי': () => ['ישראל ישראלי', 'משה כהן', 'דינה לוי'][Math.floor(Math.random() * 3)],
    'מחלקה': () => ['פיתוח', 'שיווק', 'מכירות', 'כספים'][Math.floor(Math.random() * 4)],
    'מיקום': (i) => `קומה ${Math.floor(i / 10) + 1}, חדר ${i % 10 + 100}`,
    'עדיפות': () => ['נמוכה', 'בינונית', 'גבוהה', 'קריטית'][Math.floor(Math.random() * 4)],
    'תאריך': (i) => `${(i % 28) + 1}/0${(i % 5) + 1}/2024`,
    'שינוי אחרון': () => `${Math.floor(Math.random() * 24)}:00`,
    'גרסה': (i) => `v${1 + (i % 5)}.${i % 10}`,
    'סוג': () => ['מערכת', 'משתמש', 'חיצוני'][Math.floor(Math.random() * 3)],
    'משקל': () => (Math.random() * 100).toFixed(1) + ' ק"ג',
    'נפח': () => (Math.random() * 50).toFixed(1) + ' ליטר',
    'טמפרטורה': () => (20 + Math.random() * 15).toFixed(1) + '°C',
    'לחות': () => (30 + Math.random() * 50).toFixed(0) + '%',
    'מהירות': () => Math.floor(Math.random() * 120) + ' קמ"ש',
    'זמן': () => `${Math.floor(Math.random() * 60)} דקות`,
    'מרחק': () => (Math.random() * 1000).toFixed(0) + ' מטר',
    'דירוג': () => '⭐'.repeat(Math.floor(Math.random() * 5) + 1),
    'שייכות': () => ['פנימי', 'ציבורי', 'מסווג'][Math.floor(Math.random() * 3)],
};

export const getDatabaseData = (dbType: string, count: number) => {
    // Generate a random schema for this dbType based on its name to keep it "stable" for the session
    // but random across types.
    const seed = dbType.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const random = (s: number) => {
        const x = Math.sin(s) * 10000;
        return x - Math.floor(x);
    };

    const numCols = 6 + Math.floor(random(seed) * 8); // 6 to 14 columns
    const selectedCols: string[] = [];
    const pool = [...COLUMNS_POOL];
    
    for (let i = 0; i < numCols; i++) {
        const idx = Math.floor(random(seed + i) * pool.length);
        selectedCols.push(pool.splice(idx, 1)[0]);
    }

    return Array.from({ length: count }, (_, i) => {
        const row: Record<string, any> = {
            '#': i + 1,
            'מזהה': `#${dbType}-${1000 + i}`,
        };

        selectedCols.forEach(col => {
            row[col] = VALUE_GENERATORS[col] ? VALUE_GENERATORS[col](i) : `ערך ${i}`;
        });

        return row;
    });
};

export const DATABASE_OPTIONS = [
    { value: 'LAHA', label: 'LAHA', count: '4,500' },
    { value: 'QOIQ', label: 'QOIQ', count: '12,500' },
    { value: 'MAMO', label: 'MAMO', count: '1,200' },
    { value: 'VANS', label: 'VANS', count: '850' },
    { value: 'ZORP', label: 'ZORP', count: '3,200' },
    { value: 'XILX', label: 'XILX', count: '6,100' },
];
