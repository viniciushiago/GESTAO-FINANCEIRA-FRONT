import { Modal } from "../../components/modal/Modal";
import { CategoryForm } from "./CategoryForm";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CategoryModal({ open, onClose, onSuccess }: Props) {
  return (
    <Modal open={open} onClose={onClose} title="Nova Categoria">
      <CategoryForm
        onSuccess={() => {
          onSuccess();
          onClose();
        }}
      />
    </Modal>
  );
}
