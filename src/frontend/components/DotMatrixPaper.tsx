/**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
 * @plan PLAN-20250901-TODOAI.P14
 * @requirement REQ-003
 */

import React from "react";

interface DotMatrixPaperProps {
  children?: React.ReactNode;
}

const DotMatrixPaper: React.FC<DotMatrixPaperProps> = ({ children }) => {
  /**
 * @plan PLAN-20250901-TODOAI.P22
 * @requirement REQ-003
   * @plan PLAN-20250901-TODOAI.P14
   * @requirement REQ-003.1
   * @pseudocode lines 69-73 from analysis/pseudocode/ui-components.md
   */
  return (
    <div className="dot-matrix-paper">
      <style>
        {`
          .dot-matrix-paper {
            background-color: #ffffcc; /* yellow paper */
            background-image: radial-gradient(#333 1px, transparent 1px);
            background-size: 20px 20px;
            padding: 20px;
            min-height: 100vh;
            font-family: monospace;
          }
        `}
      </style>
      {children}
    </div>
  );
};

export default DotMatrixPaper;
