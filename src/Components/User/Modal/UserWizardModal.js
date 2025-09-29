import React, { useState } from "react";
import { Modal, Button, Form, Row, Col, ProgressBar } from "react-bootstrap";
import { FaUser, FaBuilding, FaCogs, FaMoneyBill } from "react-icons/fa";

/**
 * @description Step definitions with labels + icons (Vuexy-style).
 */
const steps = [
    { label: "Personal Info", icon: <FaUser /> },
    { label: "Company Info", icon: <FaBuilding /> },
    { label: "System Info", icon: <FaCogs /> },
    { label: "Financial Info", icon: <FaMoneyBill /> },
];

const UserWizardModal = ({ show, handleClose, handleSave }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [fade, setFade] = useState(true);

    const [userData, setUserData] = useState({
        firstName: "",
        middleName: "",
        lastName: "",
        email: "",
        phone: "",
        height: "",
        weight: "",
        personalAddress: "",
        companyName: "",
        title: "",
        department: "",
        companyAddress: "",
        ipAddress: "",
        macAddress: "",
        userAgent: "",
        cardNo: "",
        cardExpire: "",
        cardType: "",
        currency: "",
        iban: "",
        coin: "",
        walletAddress: "",
        network: "",
    });

    const [validationErrors, setValidationErrors] = useState({});

    /** Handle input change */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserData({ ...userData, [name]: value });
    };

    /** Validate step fields */
    const validateStep = () => {
        let errors = {};
        if (currentStep === 0) {
            if (!userData.firstName.trim()) errors.firstName = "First Name is required";
            if (!userData.middleName.trim()) errors.middleName = "Middle Name is required";
            if (!userData.lastName.trim()) errors.lastName = "Last Name is required";
            if (!userData.email.trim()) {
                errors.email = "Email is required";
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
                errors.email = "Invalid email";
            }
            if (!userData.phone.trim()) errors.phone = "Phone number is required";
        }
        if (currentStep === 1) {
            if (!userData.companyName.trim()) errors.companyName = "Company Name is required";
            if (!userData.title.trim()) errors.title = "Title is required";
        }
        if (currentStep === 2) {
            if (!userData.ipAddress.trim()) errors.ipAddress = "IP Address is required";
        }
        if (currentStep === 3) {
            if (!userData.cardNo.trim()) errors.cardNo = "Card number is required";
            if (!userData.coin.trim()) errors.coin = "Coin is required";
        }
        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    /** Step navigation with fade animation */
    const goToStep = (step) => {
        setFade(false);
        setTimeout(() => {
            setCurrentStep(step);
            setFade(true);
        }, 200);
    };

    const nextStep = () => validateStep() && goToStep(currentStep + 1);
    const prevStep = () => goToStep(currentStep - 1);

    /** Submit final form */
    const handleSubmit = () => {
        if (validateStep()) {
            handleSave(userData);
            handleClose();
        }
    };

    /** Render fields for each step */
    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control
                                        name="firstName"
                                        value={userData.firstName}
                                        onChange={handleChange}
                                        isInvalid={!!validationErrors.firstName}
                                    />
                                    <Form.Control.Feedback type="invalid">{validationErrors.firstName}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Middle Name</Form.Label>
                                    <Form.Control
                                        name="middleName"
                                        value={userData.middleName}
                                        onChange={handleChange}
                                        isInvalid={!!validationErrors.middleName}
                                    />
                                    <Form.Control.Feedback type="invalid">{validationErrors.middleName}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control
                                        name="lastName"
                                        value={userData.lastName}
                                        onChange={handleChange}
                                        isInvalid={!!validationErrors.lastName}
                                    />
                                    <Form.Control.Feedback type="invalid">{validationErrors.lastName}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={userData.email}
                                        onChange={handleChange}
                                        isInvalid={!!validationErrors.email}
                                    />
                                    <Form.Control.Feedback type="invalid">{validationErrors.email}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Phone No.</Form.Label>
                                    <Form.Control
                                        name="phone"
                                        value={userData.phone}
                                        onChange={handleChange}
                                        isInvalid={!!validationErrors.phone}
                                    />
                                    <Form.Control.Feedback type="invalid">{validationErrors.phone}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Height (cm)</Form.Label>
                                    <Form.Control name="height" value={userData.height} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Weight (kg)</Form.Label>
                                    <Form.Control name="weight" value={userData.weight} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Address</Form.Label>
                            <Form.Control name="personalAddress" value={userData.personalAddress} onChange={handleChange} />
                        </Form.Group>
                    </>
                );
            case 1:
                return (
                    <>
                        <Form.Group className="mb-3">
                            <Form.Label>Company Name</Form.Label>
                            <Form.Control
                                name="companyName"
                                value={userData.companyName}
                                onChange={handleChange}
                                isInvalid={!!validationErrors.companyName}
                            />
                            <Form.Control.Feedback type="invalid">{validationErrors.companyName}</Form.Control.Feedback>
                        </Form.Group>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Title</Form.Label>
                                    <Form.Control
                                        name="title"
                                        value={userData.title}
                                        onChange={handleChange}
                                        isInvalid={!!validationErrors.title}
                                    />
                                    <Form.Control.Feedback type="invalid">{validationErrors.title}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Department</Form.Label>
                                    <Form.Control
                                        name="department"
                                        value={userData.department}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>Company Address</Form.Label>
                            <Form.Control
                                name="companyAddress"
                                value={userData.companyAddress}
                                onChange={handleChange}
                            />
                        </Form.Group>
                    </>
                );
            case 2:
                return (
                    <>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>IP Address</Form.Label>
                                    <Form.Control
                                        name="ipAddress"
                                        value={userData.ipAddress}
                                        onChange={handleChange}
                                        isInvalid={!!validationErrors.ipAddress}
                                    />
                                    <Form.Control.Feedback type="invalid">{validationErrors.ipAddress}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>MAC Address</Form.Label>
                                    <Form.Control
                                        name="macAddress"
                                        value={userData.macAddress}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Form.Group className="mb-3">
                            <Form.Label>User Agent</Form.Label>
                            <Form.Control name="userAgent" value={userData.userAgent} onChange={handleChange} />
                        </Form.Group>
                    </>
                );
            case 3:
                return (
                    <>
                        <h6>Bank Details</h6>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Card No.</Form.Label>
                                    <Form.Control
                                        name="cardNo"
                                        value={userData.cardNo}
                                        onChange={handleChange}
                                        isInvalid={!!validationErrors.cardNo}
                                    />
                                    <Form.Control.Feedback type="invalid">{validationErrors.cardNo}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Card Expiry</Form.Label>
                                    <Form.Control name="cardExpire" value={userData.cardExpire} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Card Type</Form.Label>
                                    <Form.Control name="cardType" value={userData.cardType} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Currency</Form.Label>
                                    <Form.Control name="currency" value={userData.currency} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>IBAN</Form.Label>
                                    <Form.Control name="iban" value={userData.iban} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                        </Row>
                        <h6 className="mt-4">Crypto Details</h6>
                        <Row>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Coin</Form.Label>
                                    <Form.Control
                                        name="coin"
                                        value={userData.coin}
                                        onChange={handleChange}
                                        isInvalid={!!validationErrors.coin}
                                    />
                                    <Form.Control.Feedback type="invalid">{validationErrors.coin}</Form.Control.Feedback>
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Wallet Address</Form.Label>
                                    <Form.Control name="walletAddress" value={userData.walletAddress} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                            <Col>
                                <Form.Group className="mb-3">
                                    <Form.Label>Network</Form.Label>
                                    <Form.Control name="network" value={userData.network} onChange={handleChange} />
                                </Form.Group>
                            </Col>
                        </Row>
                    </>
                );
            default:
                return null;
        }
    };

    const progress = ((currentStep + 1) / steps.length) * 100;

    return (
        <Modal show={show} onHide={handleClose} size="lg" centered>
            <Modal.Header closeButton>
                <Modal.Title>User Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {/* Vuexy-style steps */}
                <div className="d-flex justify-content-between mb-3">
                    {steps.map((step, index) => (
                        <div key={index} className="text-center flex-fill">
                            <div
                                className="rounded-circle mx-auto mb-2 d-flex align-items-center justify-content-center"
                                style={{
                                    width: "50px",
                                    height: "50px",
                                    backgroundColor:
                                        index === currentStep || index < currentStep
                                            ? "#5F7AA2"   // Active & Completed
                                            : "#E0E0E0",  // Inactive
                                    color: "white",
                                    fontSize: "20px",
                                    transition: "0.3s ease",
                                }}
                            >
                                {steps[index].icon}
                            </div>
                            <small
                                className={
                                    index === currentStep || index < currentStep
                                        ? "fw-bold"
                                        : "text-muted"
                                }
                                style={{
                                    color:
                                        index === currentStep || index < currentStep
                                            ? "#5F7AA2"
                                            : "#A0A0A0",
                                }}
                            >
                                {steps[index].label}
                            </small>
                        </div>
                    ))}
                </div>

                {/* Progress bar (inline styled, no custom CSS) */}
                <ProgressBar
                    now={progress}
                    className="mb-4"
                    style={{
                        height: "6px",
                        borderRadius: "10px",
                        backgroundColor: "#E0E0E0",   // background track
                    }}
                >
                    <div
                        className="progress-bar"
                        role="progressbar"
                        style={{
                            width: `${progress}%`,
                            backgroundColor: "#5F7AA2", // filled part
                        }}
                    />
                </ProgressBar>


                {/* Step content with fade */}
                <div className={`fade ${fade ? "show" : ""}`}>
                    <Form>{renderStepContent()}</Form>
                </div>
            </Modal.Body>
            <Modal.Footer className="d-flex justify-content-between">
                <div>
                    {currentStep > 0 && (
                        <Button variant="outline-secondary" onClick={prevStep}>
                            Previous
                        </Button>
                    )}
                </div>

                <div>
                    {currentStep < steps.length - 1 && (
                        <Button
                            variant="outline-primary"
                            onClick={nextStep}
                            style={{
                                borderColor: "#5F7AA2",
                                color: "#5F7AA2",
                                transition: "all 0.3s ease"
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.backgroundColor = "#5F7AA2";
                                e.target.style.color = "#fff";
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.backgroundColor = "transparent";
                                e.target.style.color = "#5F7AA2";
                            }}
                        >
                            Next
                        </Button>
                    )}

                    {currentStep === steps.length - 1 && (
                        <Button
                            onClick={handleSubmit}
                            style={{
                                backgroundColor: "#5F7AA2",
                                borderColor: "#5F7AA2",
                                color: "#fff"
                            }}
                        >
                            Submit
                        </Button>
                    )}
                </div>
            </Modal.Footer>


        </Modal >
    );
};

export default UserWizardModal;
