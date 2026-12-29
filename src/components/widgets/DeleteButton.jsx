import { IconButton } from '@mui/material';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';

// `confirm` : question posée avant une suppression qui efface un historique.
export default function DeleteButton({ name, onDelete, confirm }) {
  return (
    <IconButton
      size="small"
      aria-label={`Supprimer « ${name} »`}
      onClick={() => {
        if (!confirm || window.confirm(confirm)) onDelete();
      }}
    >
      <DeleteOutlineRoundedIcon fontSize="small" />
    </IconButton>
  );
}
