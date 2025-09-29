import React, { useEffect, useState } from "react";
import { Button, Spinner, Form } from "react-bootstrap";
import { getStates, deleteState } from "../../Services/stateService";
import { getCountries } from "../../Services/countryService";
import StateAddEditModal from "./Modal/StateAddEditModal";
import CustomTable from "../Common/CustomTable";
import { FaEdit, FaTrash } from "react-icons/fa";

/**
 * @description StateContainer component for managing states.
 */
const StateContainer = () => {

    const [states, setStates] = useState([]);
    const [countries, setCountries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [editData, setEditData] = useState(null);
    const [search, setSearch] = useState("");
    const [entries, setEntries] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);

    const fetchStates = () => {
        setLoading(true);
        getStates()
            .then((res) => {
                setStates(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to load states:", err.message);
                setLoading(false);
            });
    };

    const fetchCountries = () => {
        getCountries()
            .then((res) => {
                setCountries(res.data);
            })
            .catch((err) => {
                console.error("Failed to load countries:", err.message);
            });
    };

    useEffect(() => {
        fetchStates();
        fetchCountries();
    }, []);

    const handleDelete = (stateId) => {
        deleteState(stateId)
            .then(() => {
                fetchStates();
            })
            .catch((error) => {
                console.error("Error deleting state:", error);
            });
    };

    const handleAdd = () => {
        setEditData(null);
        setShowModal(true);
    };

    const handleEdit = (state) => {
        setEditData(state);
        setShowModal(true);
    };

    const getCountryNameById = (id) => {
        const country = countries.find((c) => c.id === id);
        return country ? country.countryName || country.name : "N/A";
    };

    const filteredStates = states.filter((state) => {
        const stateName = state.stateName || state.name || "";
        const countryName = getCountryNameById(state.countryId);
        return (
            stateName.toLowerCase().includes(search.toLowerCase()) ||
            countryName.toLowerCase().includes(search.toLowerCase())
        );
    });
    /**
     * @description Pagination logic
     */
    const totalPages = Math.ceil(filteredStates.length / entries);
    const indexOfLast = currentPage * entries;
    const indexOfFirst = indexOfLast - entries;
    const currentStates = filteredStates.slice(indexOfFirst, indexOfLast);

    return (
        <div className="card p-4">
            {/* Top Controls */}
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
                <Form.Select
                    value={entries}
                    onChange={(e) => {
                        setEntries(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                    style={{ width: "100px" }}
                >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                </Form.Select>

                <div className="d-flex gap-2 align-items-center">
                    <Form.Control
                        type="text"
                        placeholder="Search by state or country..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                        style={{ maxWidth: "250px" }}
                    />
                    <Button variant="outline-primary" onClick={handleAdd}>Add</Button>
                </div>
            </div>

            {/* Table */}
            {loading ? (
                <div className="text-center py-4">
                    <Spinner animation="border" />
                </div>
            ) : (
                <>
                    <CustomTable
                        data={currentStates}
                        headers={["State Name", "Country"]}
                        getRowData={(state) => [
                            state.stateName || state.name || "N/A",
                            getCountryNameById(state.countryId)
                        ]}
                        indexOfFirst={indexOfFirst}
                        renderActions={(state) => (
                            <>
                                <Button
                                    variant="link"
                                    className="text-warning p-0 me-2"
                                    onClick={() => handleEdit(state)}
                                    title="Edit"
                                >
                                    <FaEdit />
                                </Button>
                                <Button
                                    variant="link"
                                    className="text-danger p-0"
                                    onClick={() => handleDelete(state.id)}
                                    title="Delete"
                                >
                                    <FaTrash />
                                </Button>
                            </>
                        )}
                    />
                    {/* Entries count + Pagination on SAME line */}
                    <div className="d-flex justify-content-between align-items-center mt-2">
                        <div className="text-muted">
                            Showing {filteredStates.length === 0 ? 0 : indexOfFirst + 1} to{" "}
                            {Math.min(indexOfLast, filteredStates.length)} of {filteredStates.length} entries
                        </div>

                        {totalPages > 1 && (
                            <nav>
                                <ul className="pagination mb-0">
                                    {[...Array(totalPages)].map((_, i) => (
                                        <li
                                            key={i}
                                            className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                                        >
                                            <button
                                                className="page-link"
                                                onClick={() => setCurrentPage(i + 1)}
                                            >
                                                {i + 1}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        )}
                    </div>
                </>
            )}

            {/* Add/Edit Modal */}
            <StateAddEditModal
                show={showModal}
                handleClose={() => setShowModal(false)}
                fetchStates={fetchStates}
                editData={editData}
                countries={countries}
            />
        </div>
    );
};

export default StateContainer;
