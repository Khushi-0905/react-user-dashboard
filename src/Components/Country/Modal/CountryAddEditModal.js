import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import Swal from "sweetalert2";
import { addCountry, updateCountry } from "../../../Services/countryService";

/**
 * @description CountryAddEditModal component
 * This component is used to add or edit a country. It displays a modal with a form 
 */
const CountryAddEditModal = ({ show, handleClose, fetchCountries, editData }) => {
    const [countryName, setCountryName] = useState("");
    const [countryImg, setCountryImg] = useState("");
    const [countryCurrency, setCountryCurrency] = useState("");

    /**
     * @description useEffect hook to populate form fields when editData changes
     * This hook runs when the component mounts or when editData changes.
     */
    useEffect(() => {
        if (editData) {
            setCountryName(editData.countryName || "");
            setCountryImg(editData.countryImg || "");
            setCountryCurrency(editData.countryCurrency || "");
        } else {
            setCountryName("");
            setCountryImg("");
            setCountryCurrency("");
        }
    }, [editData]);
    const handleSave = () => {
        if (!countryName.trim() || !countryImg.trim() || !countryCurrency.trim()) {
            Swal.fire("Validation Error", "All fields are required", "warning");
            return;
        }

        const countryData = {
            countryName: countryName.trim(),
            countryImg: countryImg.trim(),
            countryCurrency: countryCurrency.trim(),
        };

        const operation = editData
            ? updateCountry(editData.id, countryData)
            : addCountry(countryData);

        operation
            .then(() => {
                Swal.fire(
                    "Success",
                    editData ? "Country updated successfully" : "Country added successfully",
                    "success"
                );
                fetchCountries();
                handleClose();
            })
            .catch((error) => {
                console.error("Error saving country:", error);
                Swal.fire("Error", "Something went wrong", "error");
            });
    };

    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>{editData ? "Edit Country" : "Add Country"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group controlId="countryName">
                        <Form.Label>Country Name</Form.Label>
                        <Form.Control
                            type="text"
                            value={countryName}
                            onChange={(e) => setCountryName(e.target.value)}
                        />
                    </Form.Group>
                    <Form.Group controlId="countryImg" className="mt-3">
                        <Form.Label>Country Image URL</Form.Label>
                        <Form.Control
                            type="text"
                            value={countryImg}
                            onChange={(e) => setCountryImg(e.target.value)}
                        />
                    </Form.Group>
                    <Form.Group controlId="countryCurrency" className="mt-3">
                        <Form.Label>Country Currency</Form.Label>
                        <Form.Control
                            type="text"
                            value={countryCurrency}
                            onChange={(e) => setCountryCurrency(e.target.value)}
                        />
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="outline-secondary" onClick={handleClose}>
                    Cancel
                </Button>
                <Button variant="outline-primary" onClick={handleSave}>
                    {editData ? "Update" : "Add"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CountryAddEditModal;



