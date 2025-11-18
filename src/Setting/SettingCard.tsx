import { Button, Space } from 'antd';
// import CustomBtn from '../../components/CustomBtn/CustomBtn';
import './Setting.scss';

interface SettingCardProps {
  iconSrc: string;
  title: string;
  description: string;
  buttonText: string;
  onButtonClick?: () => void;
}

const SettingCard: React.FC<SettingCardProps> = ({
  iconSrc,
  title,
  description,
  buttonText,
  onButtonClick,
}) => {
  return (
    <div className="settingCard">
      <Space>
        <img src={iconSrc} alt="icon" /> <h4>{title}</h4>
      </Space>
      <p>{description}</p>
      <Button type="primary" onClick={onButtonClick} block>
        {buttonText}
      </Button>
    </div>
  );
};

export default SettingCard;
