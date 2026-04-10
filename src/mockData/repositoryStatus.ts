export interface RepositoryStatus {
  id: string;
  name: string;
  type: string;
  firstEntryDate: string;
  lastEntryDate: string;
  status: 'active' | 'pending' | 'error';
}

export const repositoryStatusData: RepositoryStatus[] = [
  {
    id: '1',
    name: 'מאגר מחקר קליני אלפא',
    type: 'Structured Data',
    firstEntryDate: '01/01/2023',
    lastEntryDate: '15/05/2024',
    status: 'active',
  },
  {
    id: '2',
    name: "ניסויים גנטיים שלב ב'",
    type: 'Raw Genomic',
    firstEntryDate: '12/03/2023',
    lastEntryDate: '10/05/2024',
    status: 'active',
  },
  {
    id: '3',
    name: 'יומני חולים אמבולטוריים',
    type: 'Daily Logs',
    firstEntryDate: '22/06/2023',
    lastEntryDate: '14/05/2024',
    status: 'pending',
  },
  {
    id: '4',
    name: 'ארכיון הדמיות MRI',
    type: 'DICOM Images',
    firstEntryDate: '05/01/2022',
    lastEntryDate: '02/02/2024',
    status: 'error',
  },
];
