import React from "react";
import { Card } from "react-bootstrap";
import { useSelector } from "react-redux";

const CommonContainer = ({ title, children }) => {
    const { theme } = useSelector((state) => state.theme); // from redux theme state

    return (
        <div
            className={`p-4 min-vh-100 ${theme === "dark" ? "bg-dark text-light" : "bg-light text-dark"
                }`}
        >
            <Card
                className="shadow-lg mx-auto"
                style={{ maxWidth: "1000px", borderRadius: "15px" }}
                bg={theme === "dark" ? "dark" : "light"}
                text={theme === "dark" ? "light" : "dark"}
            >
                {title && (
                    <Card.Header as="h4" className="fw-bold text-center">
                        {title}
                    </Card.Header>
                )}
                <Card.Body>{children}</Card.Body>
            </Card>
        </div>
    );
};

export default CommonContainer;
