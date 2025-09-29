import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { AsyncPaginate } from "react-select-async-paginate";
import { getCountries } from "../../../Services/countryService";
import { addState, updateState } from "../../../Services/stateService";

/**
 * @description StateAddEditModal component for adding and editing states.
 * This component provides a modal interface for users to input state information,
 * including selecting a country from a searchable dropdown.
 */
const StateAddEditModal = ({ show, handleClose, fetchStates, editData }) => {
    const [stateName, setStateName] = useState("");
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [validated, setValidated] = useState(false);

    useEffect(() => {
        if (editData) {
            setStateName(editData.stateName || "");
            setSelectedCountry({
                value: editData.countryId,
                label: editData.countryName,
            });
        } else {
            setStateName("");
            setSelectedCountry(null);
        }
        setValidated(false);
    }, [editData, show]);
    const loadCountryOptions = (search, loadedOptions, { page }) => {
        return getCountries(10, page, search)
            .then((res) => {
                const data = res.data || [];
                const options = data.map((country) => ({
                    value: country.id,
                    label: country.countryName || country.name,
                }));

                return {
                    options,
                    hasMore: data.length === 10,
                    additional: { page: page + 1 },
                };
            })
            .catch((error) => {
                console.error("Error fetching countries:", error);
                return {
                    options: [],
                    hasMore: false,
                    additional: { page: page + 1 },
                };
            });
    };
    const handleSave = (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!stateName || !selectedCountry) {
            setValidated(true);
            return;
        }

        const payload = {
            stateName,
            countryId: selectedCountry.value,
        };

        const operation = editData
            ? updateState(editData.id, payload)
            : addState(payload);

        operation
            .then(() => {
                return fetchStates();
            })
            .then(() => {
                handleClose();
            })
            .catch((error) => {
                console.error("Error saving state:", error);
            });
    };


    return (
        <Modal show={show} onHide={handleClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>{editData ? "Edit State" : "Add State"}</Modal.Title>
            </Modal.Header>
            <Form noValidate validated={validated} onSubmit={handleSave}>
                <Modal.Body>
                    <Form.Group className="mb-3">
                        <Form.Label>Select Country</Form.Label>
                        <div className={validated && !selectedCountry ? "is-invalid" : ""}>
                            <AsyncPaginate
                                value={selectedCountry}
                                loadOptions={loadCountryOptions}
                                onChange={setSelectedCountry}
                                additional={{ page: 1 }}
                                isClearable
                                placeholder="Select Country"
                            />
                            {validated && !selectedCountry && (
                                <div className="invalid-feedback d-block">
                                    Please select a country.
                                </div>
                            )}
                        </div>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>State Name</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter state name"
                            value={stateName}
                            onChange={(e) => setStateName(e.target.value)}
                            required
                        />
                        <Form.Control.Feedback type="invalid">
                            Please enter state name.
                        </Form.Control.Feedback>
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="outline-secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button variant="outline-primary" type="submit">
                        {editData ? "Update" : "Add"}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default StateAddEditModal;
