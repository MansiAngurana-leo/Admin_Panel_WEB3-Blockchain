import React, { useState } from "react";
import { Card, Button, Typography } from "antd";
import { motion } from "framer-motion";
import {
  BarChartOutlined,
  LinkOutlined,
  DatabaseOutlined,
  LineChartOutlined,
  PictureOutlined,
} from "@ant-design/icons";

import BlockchainExplorerModal from "../../components/BlockchainExplorerModal";
import AnalyticsModal from "../../components/AnalyticsModal";
import TokenExplorerModal from "../../components/TokenExplorerModal";
import TransactionTrackerModal from "../../components/TransactionTrackerModal";

import "./BlockchainDashboard.css";

const { Title, Paragraph } = Typography;

interface DashboardCardType {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  available: boolean;
  position: string; 
}

const dashboardCards: DashboardCardType[] = [
  {
    id: "blockchain-explorer",
    title: "Blockchain Explorer",
    description: "Explore blockchain data",
    icon: <LinkOutlined style={{ fontSize: 28, color: "#4facfe" }} />,
    available: true,
    position: "top",
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "View detailed analytics",
    icon: <BarChartOutlined style={{ fontSize: 28, color: "#43e97b" }} />,
    available: true,
    position: "left",
  },
  {
    id: "token-explorer",
    title: "Token Explorer",
    description: "Discover ERC-20 tokens",
    icon: <DatabaseOutlined style={{ fontSize: 28, color: "#f093fb" }} />,
    available: true,
    position: "right",
  },
  {
    id: "transaction-tracker",
    title: "Transaction Tracker",
    description: "Track blockchain transactions",
    icon: <LineChartOutlined style={{ fontSize: 28, color: "#f5576c" }} />,
    available: true,
    position: "bottom-left",
  },
  {
    id: "nft-gallery",
    title: "NFT Gallery",
    description: "Manage your NFTs",
    icon: <PictureOutlined style={{ fontSize: 28, color: "#ff9a9e" }} />,
    available: false,
    position: "bottom-right",
  },
];

const BlockchainDashboard: React.FC = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const openModal = (id: string) => {
    const card = dashboardCards.find((c) => c.id === id);
    if (card?.available) setActiveModal(id);
  };

  const closeModal = () => setActiveModal(null);

  return (
    <div className="blockchain-tree">
      <Title
        level={2}
        style={{ color: "white", textAlign: "center", marginBottom: 50 }}
      >
         Blockchain Dashboard Tree
      </Title>

      <div className="tree-container">
        {dashboardCards.map((card) => (
          <motion.div
            key={card.id}
            className={`tree-node ${card.position}`}
            whileHover={{ scale: 1.08, rotateY: 5 }}
            animate={{ y: [0, -10, 0] }} // floating effect
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            onClick={() => openModal(card.id)}
          >
            <Card
              hoverable
              style={{
                borderRadius: 16,
                background: "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                textAlign: "center",
                width: 200,
                color: "white",
              }}
            >
              <div style={{ marginBottom: 10 }}>{card.icon}</div>
              <Title level={5} style={{ color: "white" }}>
                {card.title}
              </Title>
              <Paragraph style={{ color: "#ccc", fontSize: 12 }}>
                {card.description}
              </Paragraph>
              {card.available ? (
                <Button type="primary" size="small" shape="round">
                  Open
                </Button>
              ) : (
                <Button type="dashed" size="small" disabled>
                  Coming Soon
                </Button>
              )}
            </Card>
          </motion.div>
        ))}

        {/* Connection lines */}
        <div className="tree-lines"></div>
        <div className="tree-extra-line"></div>
        </div>

      {/* Modals */}
      <BlockchainExplorerModal
        isOpen={activeModal === "blockchain-explorer"}
        onClose={closeModal}
      />
      <AnalyticsModal
        isOpen={activeModal === "analytics"}
        onClose={closeModal}
      />
      <TokenExplorerModal
        isOpen={activeModal === "token-explorer"}
        onClose={closeModal}
      />
      <TransactionTrackerModal
        isOpen={activeModal === "transaction-tracker"}
        onClose={closeModal}
      />
    </div>
    
  );
};

export default BlockchainDashboard;
