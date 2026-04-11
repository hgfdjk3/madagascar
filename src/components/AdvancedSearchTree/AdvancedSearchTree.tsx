import { Box, Checkbox } from '@mantine/core';
import { IconPlus, IconArrowUp, IconArrowDown, IconTrash, IconX, IconFlask } from '@tabler/icons-react';
import classes from './AdvancedSearchTree.module.css';

export function AdvancedSearchTree() {
  return (
    <div className={classes.container}>
      {/* Floating Toolbar */}
      <div className={classes.toolbar}>
        <button className={classes.toolBtn} title="Add Row">
          <IconPlus size={18} stroke={2} />
        </button>
        <div className={classes.toolDivider} />
        <button className={classes.toolBtn} title="Group (Parenthesis)">
          <span style={{ fontSize: '14px', fontWeight: 'bold' }}>{"{ }"}</span>
        </button>
        <div className={classes.toolDivider} />
        <button className={classes.toolBtn} title="Ungroup">
          <span style={{ fontSize: '14px', fontWeight: 'bold' }}>{"[ ]"}</span>
        </button>
        <div className={classes.toolDivider} />
        <button className={classes.toolBtn} title="Move Up">
          <IconArrowUp size={18} stroke={1.5} />
        </button>
        <div className={classes.toolDivider} />
        <button className={classes.toolBtn} title="Move Down">
          <IconArrowDown size={18} stroke={1.5} />
        </button>
        <div className={classes.toolDivider} />
        <button className={`${classes.toolBtn} ${classes.deleteBtn}`} title="Clear All">
          <IconTrash size={18} stroke={1.5} />
        </button>
      </div>

      {/* Logic Tree Container */}
      <div className={classes.treeContainer}>
        {/* Main 'AND' Group */}
        <div className={classes.logicGroup}>
          <div className={`${classes.logicBar} ${classes.logicBarAnd}`}>
            <span className={`${classes.logicText} ${classes.logicTextAnd}`}>גם</span>
          </div>
          
          <div className={classes.rowsContainer}>
            {/* Tag Selection Row */}
            <div className={classes.row}>
              <Checkbox size="xs" />
              <select className={classes.select} style={{ width: '200px' }} defaultValue="select_field">
                <option value="select_field">בחר שדה</option>
              </select>
              <select className={classes.select} style={{ width: '120px' }} defaultValue="equals">
                <option value="equals">שווה</option>
              </select>
              
              <div className={classes.tagContainer}>
                <div className={`${classes.tag} ${classes.tagPrimary}`}>
                  <IconFlask size={14} />
                  <span>בדיקות רפואיות</span>
                  <IconX size={12} style={{ cursor: 'pointer' }} />
                </div>
                <div className={`${classes.tag} ${classes.tagDefault}`}>
                  <span>רופא</span>
                  <IconX size={12} style={{ cursor: 'pointer' }} />
                </div>
                <div className={`${classes.tag} ${classes.tagDefault}`}>
                  <span>אחות</span>
                  <IconX size={12} style={{ cursor: 'pointer' }} />
                </div>
              </div>

              <button className={classes.closeRowBtn}>
                <IconX size={18} stroke={2} />
              </button>
            </div>

            {/* Standard Row */}
            <div className={classes.row}>
              <Checkbox size="xs" />
              <select className={classes.select} style={{ width: '200px' }} defaultValue="framework">
                <option value="framework">נתוני מסגרת</option>
              </select>
              <select className={classes.select} style={{ width: '120px' }} defaultValue="equals">
                <option value="equals">שווה</option>
              </select>
              
              <input type="text" className={classes.input} placeholder="הכנס ערך" />

              <button className={classes.closeRowBtn}>
                <IconX size={18} stroke={2} />
              </button>
            </div>

            {/* Nested 'OR' Group */}
            <div className={classes.logicGroup}>
              <div className={`${classes.logicBar} ${classes.logicBarOr}`}>
                <span className={`${classes.logicText} ${classes.logicTextOr}`}>או</span>
              </div>
              <div className={classes.nestedRowsContainer}>
                <div className={classes.row}>
                  <Checkbox size="xs" />
                  <select className={classes.select} style={{ width: '200px' }} defaultValue="framework">
                    <option value="framework">נתוני מסגרת</option>
                  </select>
                  <select className={classes.select} style={{ width: '120px' }} defaultValue="equals">
                    <option value="equals">שווה</option>
                  </select>
                  <input type="text" className={classes.input} placeholder="הכנס ערך" />
                  <button className={classes.closeRowBtn}>
                    <IconX size={18} stroke={2} />
                  </button>
                </div>

                <div className={classes.row}>
                  <Checkbox size="xs" />
                  <select className={classes.select} style={{ width: '200px' }} defaultValue="framework">
                    <option value="framework">נתוני מסגרת</option>
                  </select>
                  <select className={classes.select} style={{ width: '120px' }} defaultValue="equals">
                    <option value="equals">שווה</option>
                  </select>
                  <input type="text" className={classes.input} placeholder="הכנס ערך" />
                  <button className={classes.closeRowBtn}>
                    <IconX size={18} stroke={2} />
                  </button>
                </div>
              </div>
            </div>

            {/* Nested 'NOT' Group */}
            <div className={classes.logicGroup}>
              <div className={`${classes.logicBar} ${classes.logicBarNot}`}>
                <span className={`${classes.logicText} ${classes.logicTextNot}`}>לא</span>
              </div>
              <div className={classes.nestedRowsContainer}>
                <div className={classes.row}>
                  <Checkbox size="xs" />
                  <select className={classes.select} style={{ width: '200px' }} defaultValue="framework">
                    <option value="framework">נתוני מסגרת</option>
                  </select>
                  <select className={classes.select} style={{ width: '120px' }} defaultValue="equals">
                    <option value="equals">שווה</option>
                  </select>
                  <input type="text" className={classes.input} placeholder="הכנס ערך" />
                  <button className={classes.closeRowBtn}>
                    <IconX size={18} stroke={2} />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
