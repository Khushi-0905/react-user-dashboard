import React, { useState } from "react";
import { Modal, Button, Tab, Tabs } from "react-bootstrap";
import { FaPlus, FaMinus, FaSyncAlt, FaDownload, FaTimes } from "react-icons/fa";

const UserDetailModal = ({ show, onHide, user }) => {
    const [activeTab, setActiveTab] = useState("personal");
    const [showImageModal, setShowImageModal] = useState(false);
    const [zoom, setZoom] = useState(1);

    if (!user) return null;

    // ✅ Image Download
    const handleDownload = async () => {
        try {
            const response = await fetch(user.image, { mode: "cors" });
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = `${user.firstName}_image.jpg`;
            document.body.appendChild(link);
            link.click();

            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Download failed:", error);
            alert("Failed to download image. Please try again.");
        }
    };

    return (
        <>
            {/* Main User Detail Modal */}
            <Modal show={show} onHide={onHide} size="lg" centered>
                <Modal.Header closeButton>
                    <div className="d-flex align-items-center">
                        <img
                            src={user.image}
                            alt={user.firstName}
                            style={{
                                width: "45px",
                                height: "45px",
                                borderRadius: "50%",
                                marginRight: "12px",
                                objectFit: "cover",
                                border: "2px solid #ddd",
                                cursor: "pointer",
                            }}
                            onClick={() => {
                                setZoom(1);
                                setShowImageModal(true);
                            }}
                        />
                        <Modal.Title className="mb-0">
                            {user.firstName} {user.maidenName} {user.lastName}'s Details
                        </Modal.Title>
                    </div>
                </Modal.Header>

                <Modal.Body>
                    <Tabs
                        activeKey={activeTab}
                        onSelect={(k) => setActiveTab(k)}
                        id="user-detail-tabs"
                        variant="tabs"
                        className="mb-3"
                    >
                        {/* Personal Info */}
                        <Tab
                            eventKey="personal"
                            title={
                                <span className={activeTab === "personal" ? "text-primary" : "text-dark"}>
                                    Personal Info
                                </span>
                            }
                        >
                            <div className="mb-3">
                                <div className="row fw-bold">
                                    <div className="col">First Name</div>
                                    <div className="col">Middle Name</div>
                                    <div className="col">Last Name</div>
                                </div>
                                <div className="row">
                                    <div className="col">{user.firstName}</div>
                                    <div className="col">{user.maidenName}</div>
                                    <div className="col">{user.lastName}</div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <div className="row fw-bold">
                                    <div className="col">Email</div>
                                    <div className="col">Phone</div>
                                    <div className="col">Birth Date</div>
                                </div>
                                <div className="row">
                                    <div className="col">{user.email}</div>
                                    <div className="col">{user.phone}</div>
                                    <div className="col">{user.birthDate}</div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <div className="row fw-bold">
                                    <div className="col">Height</div>
                                    <div className="col">Weight</div>
                                    <div className="col">Gender</div>
                                </div>
                                <div className="row">
                                    <div className="col">{user.height} cm</div>
                                    <div className="col">{user.weight} kg</div>
                                    <div className="col">{user.gender}</div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <strong>Address:</strong> {user.address?.address}, {user.address?.city},{" "}
                                {user.address?.state}
                            </div>
                        </Tab>

                        {/* Company Info */}
                        <Tab
                            eventKey="company"
                            title={
                                <span className={activeTab === "company" ? "text-primary" : "text-dark"}>
                                    Company Info
                                </span>
                            }
                        >
                            <div className="mb-3">
                                <div className="mb-2">
                                    <strong>Company:</strong> {user.company?.name}
                                </div>
                                <div className="mb-2">
                                    <strong>Title:</strong> {user.company?.title}
                                </div>
                                <div className="mb-2">
                                    <strong>Department:</strong> {user.company?.department}
                                </div>
                            </div>

                            <div className="mb-3">
                                <strong>Company Address:</strong> {user.company?.address?.address},{" "}
                                {user.company?.address?.city}, {user.company?.address?.state}
                            </div>
                        </Tab>

                        {/* System Info */}
                        <Tab
                            eventKey="system"
                            title={
                                <span className={activeTab === "system" ? "text-primary" : "text-dark"}>
                                    System Info
                                </span>
                            }
                        >
                            <div className="mb-3">
                                <div className="fw-bold">IP Address</div>
                                <div>{user.ip}</div>
                            </div>
                            <div className="mb-3">
                                <div className="fw-bold">MAC Address</div>
                                <div>{user.macAddress}</div>
                            </div>
                            <div className="mb-3">
                                <div className="fw-bold">User Agent</div>
                                <div>{user.userAgent}</div>
                            </div>
                        </Tab>

                        {/* Financial Info */}
                        <Tab
                            eventKey="financial"
                            title={
                                <span className={activeTab === "financial" ? "text-primary" : "text-dark"}>
                                    Financial Info
                                </span>
                            }
                        >
                            <h5 className="mb-3 text-decoration-underline">Bank Details</h5>
                            <div className="mb-3 fw-bold">Card Number</div>
                            <div>{user.bank?.cardNumber}</div>

                            <div className="mb-3 fw-bold">Card Expiry</div>
                            <div>{user.bank?.cardExpire}</div>

                            <div className="mb-3 fw-bold">Card Type</div>
                            <div>{user.bank?.cardType}</div>

                            <div className="mb-3 fw-bold">Currency</div>
                            <div>{user.bank?.currency}</div>

                            <div className="mb-4 fw-bold">IBAN</div>
                            <div>{user.bank?.iban}</div>

                            <h5 className="mb-3 text-decoration-underline">Crypto Details</h5>
                            <div className="mb-3 fw-bold">Coin</div>
                            <div>{user.crypto?.coin || "N/A"}</div>

                            <div className="mb-3 fw-bold">Wallet Address</div>
                            <div>{user.crypto?.wallet || "N/A"}</div>

                            <div className="mb-3 fw-bold">Network</div>
                            <div>{user.crypto?.network || "N/A"}</div>
                        </Tab>
                    </Tabs>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={onHide}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Image Modal with Zoom + Download + Blur Backdrop */}
            <Modal
                show={showImageModal}
                onHide={() => setShowImageModal(false)}
                size="md"
                centered
                backdrop="static"
                backdropClassName="bg-dark bg-opacity-50"
                style={{
                    backdropFilter: "blur(2px)",       // 👈 Blur applied here
                    // WebkitBackdropFilter: "blur(10px)", // Safari support

                }}
            >
                {/* Floating Close Button */}
                <Button
                    variant="light"
                    size="sm"
                    onClick={() => setShowImageModal(false)}
                    className="position-absolute top-0 end-0 shadow-sm border"
                    style={{
                        marginTop: "-12px",    // floating outside top  
                        marginRight: "-12px",  // floating outside right
                        transition: "transform 0.3s ease", // smooth animation only
                        transform: "scale(1)",
                        zIndex: 1050
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translate(-4px, 4px) scale(1)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translate(0, 0) scale(1)";
                    }}
                >
                    <FaTimes />
                </Button>
                <Modal.Body className="text-center">
                    <div
                        className="d-flex align-items-center justify-content-center bg-light rounded"
                        style={{
                            width: "100%",
                            height: "400px",
                            overflow: "auto",
                        }}
                    >
                        <img
                            src={user.image}
                            alt={user.firstName}
                            style={{
                                width: "350px",
                                height: "350px",
                                transform: `scale(${zoom})`,
                                transition: "transform 0.3s ease",
                            }}
                        />
                    </div>

                    <div className="mt-3 d-flex justify-content-center gap-2">
                        <Button
                            variant="primary"
                            size="sm"
                            onClick={() => setZoom((prev) => Math.min(prev + 0.5, 3))}
                        >
                            <FaPlus />
                        </Button>
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setZoom((prev) => Math.max(prev - 0.1, 1))}
                        >
                            <FaMinus />
                        </Button>
                        <Button variant="outline-dark" size="sm" onClick={() => setZoom(1)}>
                            <FaSyncAlt />
                        </Button>
                        <Button variant="outline-success" size="sm" onClick={handleDownload}>
                            <FaDownload />
                        </Button>
                    </div>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default UserDetailModal;



