export const SEARCH_RESULTS_MOCK_DATA = Array.from({ length: 20 }, (_, i) => ({
    '#': i + 1,
    'מזהה': `#MD-${98231 + i}`,
    'שם הרשומה': [
        'דגימת קרקע - אגן דרום', 
        'ניתוח גבישי סיליקט', 
        'ניטור מפלס מי תהום', 
        'קידוח ניסיון עומק', 
        'בדיקת הרכב פחמימני',
        'סקר סייסמי אזורי',
        'מיפוי טקטוני רחב'
    ][i % 7],
    'מקור מידע': [
        'מאגר גאולוגי לאומי', 
        'מכון מחקר מינרלי', 
        'חיישני שטח - רשת 4', 
        'מנהל מקרקעי ישראל', 
        'מכון הנפט'
    ][i % 5],
    'סוג רשומה': [
        'ניתוח מעבדה', 
        'סריקה מיקרוסקופית', 
        'נתוני טלמטריה', 
        'קידוח פיזי', 
        'צילום לוויין'
    ][i % 5],
    'סוג מחשב': [
        'Dell Latitude', 
        'HP ZBook', 
        'ThinkPad X1', 
        'MacBook Pro', 
        'ASUS ExpertBook'
    ][i % 5],
    'תאריך': `${11 + (i % 10)}/05/24`
}));

export const DATABASE_OPTIONS = [
    { value: 'LAHA', label: 'LAHA', count: '4,500' },
    { value: 'QOIQ', label: 'QOIQ', count: '12,500' },
    { value: 'MAMO', label: 'MAMO', count: '1,200' },
    { value: 'VANS', label: 'VANS', count: '850' },
];
