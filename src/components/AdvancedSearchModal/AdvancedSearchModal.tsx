import { Modal, Box, Checkbox } from '@mantine/core';
import { IconX, IconMaximize, IconDeviceFloppy, IconArrowLeft } from '@tabler/icons-react';
import classes from './AdvancedSearchModal.module.css';
import { AdvancedSearchTree } from '../AdvancedSearchTree/AdvancedSearchTree';

interface AdvancedSearchModalProps {
  opened: boolean;
  onClose: () => void;
}

export function AdvancedSearchModal({ opened, onClose }: AdvancedSearchModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      size="1280px"
      padding={0}
      radius="xl"
      centered
      transitionProps={{ transition: 'fade', duration: 200 }}
    >
      <Box dir="rtl" className={classes.modalContent}>
        
        {/* Header */}
        <header className={classes.modalHeader}>
          <div className={classes.headerActions}>
            <button className={classes.iconBtn} title="Full Screen">
              <IconMaximize size={20} stroke={2} />
            </button>
            <button className={classes.iconBtn} title="Close" onClick={onClose}>
              <IconX size={20} stroke={2} />
            </button>
          </div>
          <h2 className={classes.headerTitle}>חיפוש מתקדם</h2>
        </header>

        {/* Body */}
        <div className={classes.modalBody}>
          {/* Database Selection */}
          <section className={classes.databaseSection}>
            <label className={classes.dbLabel}>בחר מאגר:</label>
            <div className={classes.dbButtons}>
              <button className={classes.dbButtonActive}>LAHA</button>
              <button className={classes.dbButton}>QOIQ</button>
              <button className={classes.dbButton}>MAMO</button>
              <button className={classes.dbButton}>VANS</button>
              <button className={classes.dbButton}>XORI</button>
            </div>
          </section>

          {/* Tree UI Component */}
          <AdvancedSearchTree />

          {/* Metadata Section */}
          <section className={classes.metadataSection}>
            <div className={classes.metaItem}>
              <label className={classes.metaLabel}>שם חיפוש:</label>
              <input type="text" className={classes.metaInput} placeholder="הזן שם לחיפוש" />
            </div>
            
            <div className={classes.metaItem} style={{ minWidth: '220px' }}>
              <label className={classes.metaLabel}>תיאור:</label>
              <input type="text" className={classes.metaInput} placeholder="הזן תיאור קצר" />
            </div>

            <div className={classes.metaItem}>
              <label className={classes.metaLabel}>מורשי עריכה:</label>
              <input type="text" className={classes.metaInput} placeholder="לדוגמא - ניקול באבי" />
            </div>

            <div className={classes.metaItem} style={{ minWidth: '150px' }}>
              <label className={classes.metaLabel}>התראות:</label>
              <select className={classes.metaSelect}>
                <option>ללא התראה</option>
                <option>התראה במערכת</option>
                <option>התראה במערכת ולמייל</option>
              </select>
            </div>

            <div className={classes.metaCheckboxContainer}>
              <Checkbox id="restricted-search" size="xs" color="#3e417c" />
              <label htmlFor="restricted-search" className={classes.metaCheckboxLabel}>ממודר רופאים זהב</label>
            </div>
          </section>

        </div>

        {/* Footer */}
        <footer className={classes.modalFooter}>
          <button className={classes.saveSearchBtn}>
            <span>שמור חיפוש</span>
            <IconDeviceFloppy size={18} />
          </button>
          
          <button className={classes.letsSearchBtn} onClick={onClose}>
            בואו נחפש
            <IconArrowLeft size={18} />
          </button>
        </footer>

      </Box>
    </Modal>
  );
}
