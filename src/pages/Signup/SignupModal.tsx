import { Modal } from "antd";
import Signup from "./Signup";

interface SignupModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SignupModal({ open, onClose }: SignupModalProps) {
  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      width={450}
      bodyStyle={{ padding: "2rem" }}
    >
      <Signup />
    </Modal>
  );
}
