import { useEffect, useRef, useState } from 'react';
// import SettingCard from './SettingCard';
import passwordChange from '../../assets/password_change.svg';
import googleAuthentication from '../../assets/google_authentication.svg';
import privacy_policy from "../../assets/privacy_policy.svg";
import term_condition from "../../assets/tem_condition.svg";
import { Col, Modal, Row, message } from 'antd';

// import ChangePassword from './ChangePassword';
// import { PrivacyPolicy } from './PrivacyPolicy';
// import FactorAuthentication from './FactorAuthentication';
// import VerifyAuthentication from './VerifyAuthentication';
// import FactorAuthenticationBarCode from './FactorAuthenticationBarCode';
// import SendOTPAgain from './SendOTPAgain';
// import { TermsConditions } from './TermsConditions';
// import {
//   useLazyGetGoogleAuthQuery,
//   useLazyGetPageListQuery,
//   useUpdate2FaStatusMutation,
// } from '../../redux/features/settings/settings.api';
;
type ChangePasswordRef = {
  resetForm: () => void;
};

const Setting = () => {
  const [changePassword, setChangePassword] = useState(false);
  const [googleAuth, setGoogleAuth] = useState(false);
  const [privacyPolicy, setPrivacyPolicy] = useState(false);
  const [termcondition, setTermcondition] = useState(false);
  const [verifyAuthentication, setVerifyAuthentication] = useState(false);
  console.log(
    '🚀=========== ~ Setting ~ verifyAuthentication:',
    verifyAuthentication,
  );
  const [factorAuthenticationBarcode, setFactorAuthenticationBarcode] =
    useState(false);
  const [sendOTPAgain, setSendOTPAgain] = useState(false);
  const changePasswordRef = useRef<ChangePasswordRef>(null);
  const [getPageListApi] = useLazyGetPageListQuery();
  const [pageListData, setPageListData] = useState({
    list: [],
    totalCount: 0,
  });

  const [getGoogleAuthApi] = useLazyGetGoogleAuthQuery();
  const [googleAuthSettings, setGoogleAuthSettings] = useState({
    google2fa_status: 0,
    google_secret_key: '',
    qr_code: '',
  });

  const [update2FaStatusApi, { isLoading }] = useUpdate2FaStatusMutation();
  const verifyAuthenticationRef = useRef<any>(null);
  const sendOtpRef = useRef<any>(null);

  const [twofaToken, setTwofaToken] = useState('');
  const canAccess = useHasWriteAccess('SETTINGS');
  console.log(twofaToken);

  const settingCards = [
    {
      iconSrc: passwordChange,
      title: 'Change Password',
      description: 'Update your account password to keep your account secure.',
      buttonText: 'Change Password',
      onButtonClick: () => {
        if (!canAccess) {
          message.error(ERROR_MESSAGES.ACCESS);
          return false;
        }
        setChangePassword(true);
      },
    },
    {
      iconSrc: googleAuthentication,
      title: 'Google Authentication',
      description:
        'We strongly recommend turning on 2FA as an added layer of security.',
      buttonText:
        googleAuthSettings.google2fa_status === 0 ? 'Enable' : 'Disable',
      onButtonClick: () => {
        if (!canAccess) {
          message.error(ERROR_MESSAGES.ACCESS);
          return false;
        }
        handle2Fa();
      },
    },
    {
      iconSrc: privacy_policy,
      title: "Privacy Policy",
      description:
        "Read our privacy policy to understand how we manage your data.",
      buttonText: "Read Policy",
      onButtonClick: () => setPrivacyPolicy(true),
    },
    {
      iconSrc: term_condition,
      title: "Terms & Conditions",
      description: "Review the terms and conditions for using our platform.",
      buttonText: "View Terms",
      onButtonClick: () => setTermcondition(true),
    },
  ];

  const handleClose = () => {
    setChangePassword(false);
    changePasswordRef.current?.resetForm();
  };

  const getPageList = async () => {
    try {
      let data = {};
      const res = await getPageListApi(data).unwrap();
      console.log(res);
      if (res && res.list) {
        setPageListData(res);
      }
    } catch (error) {
      setPageListData({
        list: [],
        totalCount: 0,
      });
      console.log(error);
    }
  };

  const getContentByName = (name: string) => {
    let data: any = pageListData.list.find((x: any) => x.name === name);
    console.log("chkkkkkkkkkkkk the data",data)
    if (data)
      return {
        content: (data.content as string) || undefined,
        pageId: data.id as number,
      };
    return {
      content: undefined,
      pageId: -1,
    };
  };

  const handle2Fa = () => {
    if (googleAuthSettings.google2fa_status === 0) {
      setGoogleAuth(true);
    } else {
      setSendOTPAgain(true);
    }

    // getGoogleAuth();
  };

  const open2faCodeModal = () => {
    if (googleAuthSettings.google2fa_status === 0) {
      setGoogleAuth(false);
      setFactorAuthenticationBarcode(true);
    } else {
      setGoogleAuth(false);
      getGoogleAuth();
    }
  };

  const getGoogleAuth = async () => {
    try {
      let data = {};
      const res = await getGoogleAuthApi(data).unwrap();
      console.log({ googleAuthRes: res });
      if (res) {
        setGoogleAuthSettings({
          google2fa_status: res.google2fa_status || 0,
          google_secret_key: res.google_secret_key || '',
          qr_code: res.qr_code || '',
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const update2Fa = debounce(async (value: any) => {
    try {
      let data = {
        action: googleAuthSettings.google2fa_status === 0 ? 1 : 0,
        googleSecretKey: googleAuthSettings.google_secret_key,
        token: value.twofaCode,
      };

      console.log({ data });
      const res = await update2FaStatusApi(data).unwrap();
      console.log({ res });
      message.success(res.message);
      if (googleAuthSettings.google2fa_status === 0) {
        setVerifyAuthentication(false);
        setFactorAuthenticationBarcode(false);
        setGoogleAuth(false);
        getGoogleAuth();
      }

      if (googleAuthSettings.google2fa_status === 1) {
        setSendOTPAgain(false);
        setGoogleAuth(true);
        sendOtpRef.current?.resetForm();
      }
    } catch (error: any) {
      console.log(error);
      throw new Error(error.message);
    }
  }, 1500);

  const handleVerificationAuthClose = () => {
    setVerifyAuthentication(false);
    verifyAuthenticationRef?.current?.resetForm();
  };

  const turnOff2Fa = debouce(async (value: any) => {
    try {
      await update2Fa(value);

      setTwofaToken(value?.twofaCode);
    } catch (error) {
      console.log(error);
    }
  }, 1500);

  const handleCancelSendOtp = () => {
    setSendOTPAgain(false);
    sendOtpRef?.current?.resetForm();
  };

  useEffect(() => {
    getGoogleAuth();
    getPageList();
  }, []);

  return (
    <div>
      <Row gutter={[16, 16]}>
        {settingCards.map((card, index) => (
          <Col key={index} xl={6} md={12} xs={24}>
            <SettingCard
              iconSrc={card.iconSrc}
              title={card.title}
              description={card.description}
              buttonText={card.buttonText}
              onButtonClick={card.onButtonClick}
            />
          </Col>
        ))}
      </Row>
      <Modal
        title="Change Password"
        open={changePassword}
        onOk={() => setChangePassword(false)}
        onCancel={() => handleClose()}
      >
        <ChangePassword
          ref={changePasswordRef}
          close={() => setChangePassword(false)}
        />
      </CommonModal>
      {/* ===================================== */}
      <Modal
        open={googleAuth}
        onOk={() => setGoogleAuth(false)}
        onCancel={() => setGoogleAuth(false)}
      >
        {/* <FactorAuthentication
          title="2-Factor Authentication"
          description="We strongly recommend turning on 2FA as an
           added layer of security
           Enabling 2FA helps keep your
          account safe from hackers."
          buttonText={
            googleAuthSettings.google2fa_status === 0
              ? 'Turn ON 2FA'
              : 'Turn OFF 2FA'
          }
          onButtonClick={() => open2faCodeModal()}
        /> */}
      </Modal>
      <Modal
        open={factorAuthenticationBarcode}
        onOk={() => setFactorAuthenticationBarcode(false)}
        onCancel={() => setFactorAuthenticationBarcode(false)}
      >
        {/* <FactorAuthenticationBarCode
          onButtonClick={() => setVerifyAuthentication(true)}
          data={googleAuthSettings}
        /> */}
      </Modal>
      <Modal
        open={verifyAuthentication}
        onOk={() => setVerifyAuthentication(false)}
        onCancel={() => handleVerificationAuthClose()}
      >
        {/* <VerifyAuthentication
          handleClick={update2Fa}
          ref={verifyAuthenticationRef}
        /> */}
      </Modal>
      <Modal
        open={sendOTPAgain}
        onOk={() => setSendOTPAgain(false)}
        onCancel={() => handleCancelSendOtp()}
      >
        {/* <SendOTPAgain
          handleClick={turnOff2Fa}
          isLoading={isLoading}
          ref={sendOtpRef}
        /> */}
      </Modal>
      {/* ======================================== */}
      <Modal
        title="Privacy Policy"
        open={privacyPolicy}
        onOk={() => setPrivacyPolicy(false)}
        onCancel={() => setPrivacyPolicy(false)}
        width={771}
      >
        {/* <PrivacyPolicy
          data={getContentByName('Privacy Policy')}
          close={() => setPrivacyPolicy(false)}
        /> */}
      </Modal>
      <Modal
        title="Terms and Conditions"
        open={termcondition}
        onOk={() => setTermcondition(false)}
        onCancel={() => setTermcondition(false)}
      >
       
      </Modal>
    </div>
  );
};

export default Setting;
