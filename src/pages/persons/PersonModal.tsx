import { Modal } from "../../components/modal/Modal";
import { PersonForm } from "./PersonForm";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function PersonModal({ open, onClose, onSuccess }: Props) {
  return (
    <Modal open={open} onClose={onClose} title="Nova Pessoa">
      <PersonForm
        onSuccess={async () => {
          await onSuccess();
          onClose();
        }}
      />
    </Modal>
  );
}
