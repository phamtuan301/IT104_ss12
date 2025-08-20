import React from 'react';

type Props = {
  onEdit: () => void;
  onDelete: () => void;
};

const ActionButtons: React.FC<Props> = ({ onEdit, onDelete }) => {
  return (
    <div>
      <button onClick={onEdit} style={{ marginRight: '10px' }}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
};

export default ActionButtons;
