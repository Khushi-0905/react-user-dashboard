import React, { useEffect, useState } from "react";
import { Button, Form, Pagination, Spinner } from "react-bootstrap";
import Swal from "sweetalert2";
import { FaEdit, FaTrash } from "react-icons/fa";

import CityAddEditModal from "./Modal/CityAddEditModal";
import { getCities, deleteCity } from "../../Services/cityService";
import CustomTable from "../Common/CustomTable";

const CityContainer = () => {
    const [city, setCity] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editData, setEditData] = useState(null);
    const [entriesPerPage, setEntriesPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [totalRecords, setTotalRecords] = useState(0);

    const fetchCity = () => {
        setLoading(true);
        getCities(entriesPerPage, currentPage, searchTerm)
            .then((response) => {
                const data = response.data;
                setCity(data);

                const totalCount = Number(response.headers["x-total-count"] || data.length);
                setTotalRecords(totalCount);
                setTotalPages(Math.ceil(totalCount / entriesPerPage));
            })
            .catch(() => {
                setCity([]);
                setTotalRecords(0);
                setTotalPages(1);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchCity();
    }, [currentPage, entriesPerPage, searchTerm]);

    const handleAdd = () => {
        setEditData(null);
        setShowModal(true);
    };

    const handleEdit = (city) => {
        setEditData(city);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "This city will be permanently deleted!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                deleteCity(id)
                    .then(() => {
                        Swal.fire("Deleted!", "City deleted successfully.", "success");

                        const updatedTotal = totalRecords - 1;
                        const updatedTotalPages = Math.ceil(updatedTotal / entriesPerPage);

                        if (currentPage > updatedTotalPages && currentPage !== 1) {
                            setCurrentPage(currentPage - 1);
                        } else {
                            fetchCity();
                        }
                    })
                    .catch(() => {
                        Swal.fire("Error", "Failed to delete city", "error");
                    });
            }
        });
    };

    const renderPagination = () => {
        if (totalPages <= 1) return null;

        const pages = [];
        pages.push(<Pagination.First key="first" onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />);
        pages.push(<Pagination.Prev key="prev" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} />);

        for (let number = 1; number <= totalPages; number++) {
            pages.push(
                <Pagination.Item key={number} active={number === currentPage} onClick={() => setCurrentPage(number)}>
                    {number}
                </Pagination.Item>
            );
        }

        pages.push(<Pagination.Next key="next" onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages} />);
        pages.push(<Pagination.Last key="last" onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />);

        return <Pagination>{pages}</Pagination>;
    };

    return (
        <div className="card p-4">
            {/* Top Controls */}
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap ">
                <Form.Group controlId="entriesPerPage" className="d-flex align-items-center">
                    <Form.Label className="me-4">Show</Form.Label>
                    <Form.Select
                        value={entriesPerPage}
                        onChange={(e) => {
                            setEntriesPerPage(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                    >
                        {[3, 5, 10, 20, 50, 100].map((n) => (
                            <option key={n} value={n}>{n}</option>
                        ))}
                    </Form.Select>
                    <span className="ms-2">entries</span>
                </Form.Group>

                <div className="d-flex align-items-center gap-2 ms-auto">
                    <Form.Control
                        type="search"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                        style={{ width: "200px" }}
                    />
                    <Button variant="outline-primary" onClick={handleAdd}>Add</Button>
                </div>
            </div>

            {/* Table */}
            {loading ? (
                <div className="d-flex justify-content-center py-5">
                    <Spinner animation="border" variant="primary" />
                </div>
            ) : (
                <>
                    <CustomTable
                        data={city}
                        headers={["City", "State", "Country"]}
                        getRowData={(c) => [c.cityName, c.stateName || "-", c.countryName || "-"]}
                        indexOfFirst={(currentPage - 1) * entriesPerPage}
                        renderActions={(row) => (
                            <>
                                <Button variant="link"
                                    className="text-warning p-0 me-2"
                                    onClick={() => handleEdit(row)}
                                    title="Edit">
                                    <FaEdit />
                                </Button>
                                <Button variant="link"
                                    className="text-danger p-0"
                                    onClick={() => handleDelete(row.id)}
                                    title="Delete">
                                    <FaTrash />
                                </Button>
                            </>
                        )}
                    />

                    {/* Bottom Pagination & Info */}
                    {city.length > 0 && (
                        <div className="d-flex justify-content-between align-items-center mt-2">
                            <div className="text-muted">
                                Showing <strong>{(currentPage - 1) * entriesPerPage + 1}</strong> to{" "}
                                <strong>{Math.min(currentPage * entriesPerPage, totalRecords)}</strong> of{" "}
                                <strong>{totalRecords}</strong> entries
                            </div>
                            {renderPagination()}
                        </div>
                    )}
                </>
            )}

            {/* Modal */}
            <CityAddEditModal
                show={showModal}
                handleClose={() => setShowModal(false)}
                fetchCity={fetchCity}
                editData={editData}
            />
        </div>
    );
};

export default CityContainer;



// import React, { useEffect, useState } from "react";
// import { Button, Table, Form, Pagination, Spinner } from "react-bootstrap";
// import Swal from "sweetalert2";
// import CityAddEditModal from "./Modal/CityAddEditModal";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import { getCities, deleteCity } from "../../Services/cityService";

// /**
//  *
//  * @description CityContainer component handles the display, addition, editing, and deletion of cities.
//  * It includes pagination, search functionality, and a modal for adding/editing cities.

//  */
// const CityContainer = () => {
//     // State for city data, modal visibility
//     const [city, setCity] = useState([]);
//     const [showModal, setShowModal] = useState(false);
//     // State for edit data, entries per page, current page, loading state, total pages, search term, and total records
//     const [editData, setEditData] = useState(null);
//     const [entriesPerPage, setEntriesPerPage] = useState(5);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [loading, setLoading] = useState(false);
//     const [totalPages, setTotalPages] = useState(1);
//     const [searchTerm, setSearchTerm] = useState("");
//     const [totalRecords, setTotalRecords] = useState(0);

//     // Fetch cities from the API
//     const fetchCity = () => {
//         setLoading(true);

//         getCities(entriesPerPage, currentPage, searchTerm)
//             .then((response) => {
//                 const data = response.data;

//                 setCity(data);
//                 const totalCount = Number(response.headers["x-total-count"] || data.length);
//                 setTotalRecords(totalCount);
//                 setTotalPages(Math.ceil(totalCount / entriesPerPage));
//                 setLoading(false);
//             })
//             .catch((error) => {
//                 console.error("Failed to fetch cities", error);
//                 setCity([]);
//                 setTotalPages(1);
//                 setTotalRecords(0);
//                 setLoading(false);
//             });
//     };

//     // Fetch cities when the component mounts or when pagination/search changes
//     useEffect(() => {
//         fetchCity();
//     }, [currentPage, entriesPerPage, searchTerm]);

//     // Function to handle adding a new city or editing an existing one
//     const handleAdd = () => {
//         setEditData(null);
//         setShowModal(true);
//     };

//     // Function to handle editing a city
//     const handleEdit = (city) => {
//         setEditData(city);
//         setShowModal(true);
//     };

//     // Function to handle deleting a city
//     const handleDelete = (id) => {
//         Swal.fire({
//             title: "Are you sure?",
//             text: "This city will be permanently deleted!",
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonColor: "#3085d6",
//             cancelButtonColor: "#d33",
//             confirmButtonText: "Yes, delete it!",
//         })
//             .then((confirm) => {
//                 if (confirm.isConfirmed) {
//                     deleteCity(id)
//                         .then(() => {
//                             Swal.fire("Deleted!", "City deleted successfully.", "success");

//                             const updatedTotal = totalRecords - 1;
//                             const updatedTotalPages = Math.ceil(updatedTotal / entriesPerPage);

//                             if (currentPage > updatedTotalPages && currentPage !== 1) {
//                                 setCurrentPage(currentPage - 1);
//                             } else {
//                                 fetchCity();
//                             }

//                             setTotalRecords(updatedTotal);
//                             setTotalPages(updatedTotalPages);
//                         })
//                         .catch((error) => {
//                             console.error("Error deleting:", error);
//                             Swal.fire("Error", "Failed to delete city", "error");
//                         });
//                 }
//             });
//     };

//     // Function to render pagination controls
//     const renderPagination = () => {
//         if (totalPages <= 1) return null;

//         const maxPagesToShow = 6;
//         const currentGroup = Math.floor((currentPage - 1) / maxPagesToShow);
//         const startPage = currentGroup * maxPagesToShow + 1;
//         const endPage = Math.min(startPage + maxPagesToShow - 1, totalPages);

//         const pages = [];

//         pages.push(
//             <Pagination.First key="first" onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
//         );

//         pages.push(
//             <Pagination.Prev key="prev" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} />
//         );

//         for (let number = startPage; number <= endPage; number++) {
//             pages.push(
//                 <Pagination.Item
//                     key={number}
//                     active={number === currentPage}
//                     onClick={() => setCurrentPage(number)}
//                 >
//                     {number}
//                 </Pagination.Item>
//             );
//         }

//         pages.push(
//             <Pagination.Next key="next" onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages} />
//         );

//         pages.push(
//             <Pagination.Last key="last" onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />
//         );

//         return (
//             <div className="d-flex justify-content-end w-100">
//                 <Pagination className="mb-0 flex-wrap">{pages}</Pagination>
//             </div>
//         );
//     };

//     return (
//         <div className="card p-4">
//             <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
//                 <Form.Group controlId="entriesPerPage" className="d-flex align-items-center">
//                     <Form.Label className="me-2">Show</Form.Label>
//                     <Form.Select
//                         value={entriesPerPage}
//                         onChange={(e) => {
//                             setEntriesPerPage(Number(e.target.value));
//                             setCurrentPage(1);
//                         }}
//                     >
//                         {[3, 5, 10, 20, 50, 100].map((n) => (
//                             <option key={n} value={n}>{n}</option>
//                         ))}
//                     </Form.Select>
//                     <span className="ms-2">entries</span>
//                 </Form.Group>

//                 <div className="d-flex align-items-center gap-2 ms-auto">
//                     <Form.Control
//                         type="search"
//                         placeholder="Search..."
//                         value={searchTerm}
//                         onChange={(e) => {
//                             setSearchTerm(e.target.value);
//                             setCurrentPage(1);
//                         }}
//                         style={{ width: "200px" }}
//                     />
//                     <Button onClick={handleAdd}>
//                         Add
//                     </Button>
//                 </div>
//             </div>

//             {loading ? (
//                 <div className="d-flex justify-content-center align-items-center py-5">
//                     <Spinner animation="border" variant="primary" />
//                 </div>
//             ) : (
//                 <>
//                     <div className="mb-3 overflow-auto" style={{ maxHeight: "400px" }}>
//                         <Table hover responsive>
//                             <thead>
//                                 <tr>
//                                     <th>#</th>
//                                     <th>City</th>
//                                     <th>State</th>
//                                     <th>Country</th>
//                                     <th>Actions</th>
//                                 </tr>
//                             </thead>
//                             <tbody>
//                                 {city.length === 0 ? (
//                                     <tr>
//                                         <td colSpan="5" className="text-center text-muted">
//                                             No matching city found.
//                                         </td>
//                                     </tr>
//                                 ) : (
//                                     city.map((c, i) => (
//                                         <tr key={c.id}>
//                                             <td>{(currentPage - 1) * entriesPerPage + i + 1}</td>
//                                             <td>{c.cityName}</td>
//                                             <td>{c.stateName || "-"}</td>
//                                             <td>{c.countryName || "-"}</td>
//                                             <td>
//                                                 <Button variant="link" onClick={() => handleEdit(c)} >
//                                                     <FaEdit />
//                                                 </Button>
//                                                 <Button variant="link" onClick={() => handleDelete(c.id)} className="text-danger">
//                                                     <FaTrash />
//                                                 </Button>
//                                             </td>
//                                         </tr>
//                                     ))
//                                 )}
//                             </tbody>
//                         </Table>
//                     </div>

//                     {city.length > 0 && (
//                         <div className="d-flex justify-content-between align-items-center mt-2 flex-wrap">
//                             <div className="text-muted mb-2">
//                                 Showing <strong>{(currentPage - 1) * entriesPerPage + 1}</strong> to{" "}
//                                 <strong>{Math.min(currentPage * entriesPerPage, totalRecords)}</strong> of{" "}
//                                 <strong>{totalRecords}</strong> entries
//                             </div>
//                             <div className="d-flex justify-content-end w-100 mt-2">
//                                 {renderPagination()}
//                             </div>
//                         </div>
//                     )}
//                 </>
//             )}

//             <CityAddEditModal
//                 show={showModal}
//                 handleClose={() => setShowModal(false)}
//                 fetchCity={fetchCity}
//                 editData={editData}
//             />
//         </div>
//     );
// };

// export default CityContainer;

