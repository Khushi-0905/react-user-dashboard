import React from "react";
import { Card, Table, Spinner, Form, Button } from "react-bootstrap";
import { FaEdit, FaTrash } from "react-icons/fa";

const TableWithPaginationCard = ({
    title,
    columns,
    data,
    loading,
    currentPage,
    totalPages,
    onPageChange,
    onEdit,
    onDelete,
    limit,
    setLimit,
    totalRecords,
    searchTerm,
    onSearch,
    onAdd,
}) => {
    return (
        <Card className="shadow-sm">
            <Card.Body>
                {/* Header with Add + Search Bar */}
                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <Card.Title className="mb-0">{title}</Card.Title>
                    <div className="d-flex align-items-center gap-2">
                        <Button variant="primary" onClick={onAdd}>
                            Add
                        </Button>
                        <Form.Control
                            type="search"
                            placeholder="Search..."
                            value={searchTerm}
                            onChange={onSearch}
                            aria-label="Search records"
                            style={{ width: "200px" }}
                        />
                    </div>
                </div>

                {/* Top Controls */}
                <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                    <Form.Group controlId="entriesPerPage" className="d-flex align-items-center">
                        <Form.Label className="me-2 mb-0">Show</Form.Label>
                        <Form.Select
                            aria-label="Select number of entries per page"
                            value={limit}
                            onChange={(e) => {
                                setLimit(Number(e.target.value));
                                onPageChange(1); // Reset to first page
                            }}
                        >
                            {[5, 10, 20, 50, 100].map((n) => (
                                <option key={n} value={n}>
                                    {n}
                                </option>
                            ))}
                        </Form.Select>
                        <span className="ms-2">entries</span>
                    </Form.Group>
                </div>

                {/* Table */}
                <div className="table-responsive">
                    <Table striped bordered hover>
                        <thead className="table-dark">
                            <tr>
                                {columns.map((col, index) => (
                                    <th key={`col-${index}`}>{col.label}</th>
                                ))}
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={columns.length + 1} className="text-center">
                                        <Spinner animation="border" />
                                    </td>
                                </tr>
                            ) : totalRecords === 0 ? (
                                <tr>
                                    <td colSpan={columns.length + 1} className="text-center">
                                        No records found.
                                    </td>
                                </tr>
                            ) : (
                                data.map((row, rowIndex) => (
                                    <tr key={`row-${row.id || rowIndex}`}>
                                        {columns.map((col, colIndex) => (
                                            <td key={`cell-${rowIndex}-${colIndex}`}>
                                                {col.render ? col.render(row) : row[col.key]}
                                            </td>
                                        ))}
                                        <td>
                                            <FaEdit
                                                className="me-2 text-warning"
                                                style={{ cursor: "pointer" }}
                                                onClick={() => onEdit(row)}
                                                title="Edit"
                                            />
                                            <FaTrash
                                                className="text-danger"
                                                style={{ cursor: "pointer" }}
                                                onClick={() => onDelete(row.id)}
                                                title="Delete"
                                            />
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </Table>
                </div>
                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="d-flex justify-content-end mt-4">
                        <nav aria-label="Page navigation example">
                            <ul className="pagination">
                                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                    <button className="page-link" onClick={() => onPageChange(currentPage - 1)}>
                                        &laquo;
                                    </button>
                                </li>
                                {Array.from({ length: totalPages }, (_, index) => {
                                    const page = index + 1;
                                    return (
                                        <li key={page} className={`page-item ${currentPage === page ? "active" : ""}`}>
                                            <button className="page-link" onClick={() => onPageChange(page)}>
                                                {page}
                                            </button>
                                        </li>
                                    );
                                })}
                                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                                    <button className="page-link" onClick={() => onPageChange(currentPage + 1)}>
                                        &raquo;
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                )}



            </Card.Body>
        </Card>
    );
};

export default TableWithPaginationCard;
