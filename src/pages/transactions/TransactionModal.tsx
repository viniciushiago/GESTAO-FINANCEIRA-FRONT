import { Modal } from "../../components/modal/Modal";
import { TransactionForm } from "./TransactionForm";

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function TransactionModal({ open, onClose, onSuccess }: Props) {
  return (
    <Modal open={open} onClose={onClose} title="Nova Transação">
      <TransactionForm
        onSuccess={async () => {
          await onSuccess();
          onClose();
        }}
      />
    </Modal>
  );
}