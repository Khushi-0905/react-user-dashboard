
import React, { useEffect, useState } from "react";
import { Button, Form, Spinner, Pagination } from "react-bootstrap";
import Swal from "sweetalert2";
import axios from "axios";
import { FaEdit, FaTrash, FaDownload } from "react-icons/fa"; // Example icons
import CustomTable from "../Common/CustomTable";
import CountryAddEditModal from "./Modal/CountryAddEditModal";
import { deleteCountry } from "../../Services/countryService";

const CountryContainer = () => {
    const [allCountries, setAllCountries] = useState([]);
    const [filteredCountries, setFilteredCountries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [limit, setLimit] = useState(5);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editData, setEditData] = useState(null);

    useEffect(() => {
        fetchCountries();
    }, []);

    useEffect(() => {
        handleSearchAndPagination();
    }, [searchTerm, allCountries, currentPage, limit]);

    const fetchCountries = () => {
        setLoading(true);
        axios
            .get("https://68763c0a814c0dfa653b3b85.mockapi.io/api/v1/country")
            .then((res) => {
                setAllCountries(res.data || []);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching countries:", err);
                setLoading(false);
            });
    };

    const handleSearchAndPagination = () => {
        let filtered = allCountries;

        if (searchTerm) {
            const lower = searchTerm.toLowerCase();
            filtered = filtered.filter(
                (item) =>
                    item.name.toLowerCase().includes(lower) ||
                    item.currency?.toLowerCase().includes(lower)
            );
        }

        const start = (currentPage - 1) * limit;
        const end = start + limit;
        setFilteredCountries(filtered.slice(start, end));
    };

    const handleAdd = () => {
        setEditData(null);
        setShowModal(true);
    };

    const handleEdit = (row) => {
        setEditData({
            id: row.id,
            countryName: row.name,
            countryImg: row.flag,
            countryCurrency: row.currency,
        });
        setShowModal(true);
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "This will permanently delete the country.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                deleteCountry(id)
                    .then(() => {
                        Swal.fire("Deleted!", "Country has been deleted.", "success");
                        fetchCountries();
                    })
                    .catch(() => {
                        Swal.fire("Error!", "Failed to delete country.", "error");
                    });
            }
        });
    };

    const totalRecords = allCountries.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    ).length;

    const totalPages = Math.ceil(totalRecords / limit);
    const indexOfFirst = (currentPage - 1) * limit;

    const renderPagination = () => {
        if (totalPages <= 1) return null;

        const items = [];
        for (let i = 1; i <= totalPages; i++) {
            items.push(
                <Pagination.Item
                    key={i}
                    active={i === currentPage}
                    onClick={() => setCurrentPage(i)}
                >
                    {i}
                </Pagination.Item>
            );
        }

        return (
            <div className="d-flex justify-content-end mt-2">
                <Pagination>{items}</Pagination>
            </div>
        );
    };

    return (
        <div className="card p-4">
            {/* Top Controls */}
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <Form.Group className="d-flex align-items-center">
                    <Form.Label className="me-2 mb-0">Show</Form.Label>
                    <Form.Select
                        size="sm"
                        value={limit}
                        onChange={(e) => {
                            setLimit(Number(e.target.value));
                            setCurrentPage(1);
                        }}
                    >
                        {[5, 10, 20, 50, 100].map((val) => (
                            <option key={val} value={val}>
                                {val}
                            </option>
                        ))}
                    </Form.Select>
                    <span className="ms-2">entries</span>
                </Form.Group>

                <div className="d-flex gap-2 ms-auto">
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
                        data={filteredCountries}
                        headers={["Country", "Currency"]}
                        getRowData={(row) => [
                            <>
                                {row.flag && (
                                    <img
                                        src={row.flag}
                                        alt="Flag"
                                        style={{ width: 30, height: 20, marginRight: 8 }}
                                    />
                                )}
                                {row.name}
                            </>,
                            row.currency || "-",
                        ]}
                        indexOfFirst={indexOfFirst}
                        renderActions={(row) => (
                            <>
                                <Button
                                    variant="link"
                                    // size="sm"
                                    className="text-warning p-0 me-2"
                                    onClick={() => handleEdit(row)}
                                >
                                    <FaEdit />
                                </Button>
                                {/* <Button
                                    variant="link"
                                    // size="sm"
                                    className="text-danger p-0 me-2"
                                    onClick={() => handleDelete(row.id)}
                                >
                                    <FaTrash />
                                </Button> */}
                                <Button
                                    variant="link"
                                    // size="sm"
                                    className="text-primary p-0 me-2"
                                // onClick={() => handleEdit(row)}
                                >
                                    <FaDownload />
                                </Button>
                            </>
                        )}
                    />

                    {/* Footer */}
                    <div className="d-flex justify-content-between align-items-center mt-2 flex-wrap">
                        <div className="text-muted">
                            Showing <strong>{indexOfFirst + 1}</strong> to{" "}
                            <strong>{Math.min(indexOfFirst + limit, totalRecords)}</strong> of{" "}
                            <strong>{totalRecords}</strong> entries
                        </div>
                        {renderPagination()}
                    </div>
                </>
            )}

            {/* Add/Edit Modal */}
            {showModal && (
                <CountryAddEditModal
                    show={showModal}
                    handleClose={() => setShowModal(false)}
                    fetchCountries={fetchCountries}
                    editData={editData}
                />
            )}
        </div>
    );
};

export default CountryContainer;


// import React, { useEffect, useState } from "react";
// import { Button, Form, Spinner, Pagination } from "react-bootstrap";
// import Swal from "sweetalert2";
// import axios from "axios";
// import CustomTable from "../Common/CustomTable";
// import CountryAddEditModal from "./Modal/CountryAddEditModal";
// import { deleteCountry } from "../../Services/countryService";

// const CountryContainer = () => {
//     const [allCountries, setAllCountries] = useState([]);
//     const [filteredCountries, setFilteredCountries] = useState([]);
//     const [loading, setLoading] = useState(false);
//     const [currentPage, setCurrentPage] = useState(1);
//     const [limit, setLimit] = useState(5);
//     const [searchTerm, setSearchTerm] = useState("");
//     const [showModal, setShowModal] = useState(false);
//     const [editData, setEditData] = useState(null);

//     useEffect(() => {
//         fetchCountries();
//     }, []);

//     useEffect(() => {
//         handleSearchAndPagination();
//     }, [searchTerm, allCountries, currentPage, limit]);

//     const fetchCountries = () => {
//         setLoading(true);
//         axios
//             .get("https://68763c0a814c0dfa653b3b85.mockapi.io/api/v1/country")
//             .then((res) => {
//                 setAllCountries(res.data || []);
//                 setLoading(false);
//             })
//             .catch((err) => {
//                 console.error("Error fetching countries:", err);
//                 setLoading(false);
//             });
//     };

//     const handleSearchAndPagination = () => {
//         let filtered = allCountries;

//         if (searchTerm) {
//             const lower = searchTerm.toLowerCase();
//             filtered = filtered.filter(
//                 (item) =>
//                     item.name.toLowerCase().includes(lower) ||
//                     item.currency?.toLowerCase().includes(lower)
//             );
//         }

//         const start = (currentPage - 1) * limit;
//         const end = start + limit;
//         setFilteredCountries(filtered.slice(start, end));
//     };

//     const handleAdd = () => {
//         setEditData(null);
//         setShowModal(true);
//     };

//     const handleEdit = (row) => {
//         setEditData({
//             id: row.id,
//             countryName: row.name,
//             countryImg: row.flag,
//             countryCurrency: row.currency,
//         });
//         setShowModal(true);
//     };

//     const handleDelete = (id) => {
//         Swal.fire({
//             title: "Are you sure?",
//             text: "This will permanently delete the country.",
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonText: "Yes, delete it!",
//         }).then((result) => {
//             if (result.isConfirmed) {
//                 deleteCountry(id)
//                     .then(() => {
//                         Swal.fire("Deleted!", "Country has been deleted.", "success");
//                         fetchCountries();
//                     })
//                     .catch(() => {
//                         Swal.fire("Error!", "Failed to delete country.", "error");
//                     });
//             }
//         });
//     };

//     const totalRecords = allCountries.filter((item) =>
//         item.name.toLowerCase().includes(searchTerm.toLowerCase())
//     ).length;

//     const totalPages = Math.ceil(totalRecords / limit);
//     const indexOfFirst = (currentPage - 1) * limit;

//     const renderPagination = () => {
//         if (totalPages <= 1) return null;

//         const items = [];
//         for (let i = 1; i <= totalPages; i++) {
//             items.push(
//                 <Pagination.Item key={i} active={i === currentPage} onClick={() => setCurrentPage(i)}>
//                     {i}
//                 </Pagination.Item>
//             );
//         }

//         return (
//             <div className="d-flex justify-content-end mt-2">
//                 <Pagination>{items}</Pagination>
//             </div>
//         );
//     };

//     return (
//         <div className="card p-4">
//             <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
//                 <Form.Group className="d-flex align-items-center">
//                     <Form.Label className="me-2 mb-0">Show</Form.Label>
//                     <Form.Select
//                         size="sm"
//                         value={limit}
//                         onChange={(e) => {
//                             setLimit(Number(e.target.value));
//                             setCurrentPage(1);
//                         }}
//                     >
//                         {[5, 10, 20, 50, 100].map((val) => (
//                             <option key={val} value={val}>
//                                 {val}
//                             </option>
//                         ))}
//                     </Form.Select>
//                     <span className="ms-2">entries</span>
//                 </Form.Group>

//                 <div className="d-flex gap-2 ms-auto">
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
//                     <Button onClick={handleAdd}>Add</Button>
//                 </div>
//             </div>

//             {loading ? (
//                 <div className="d-flex justify-content-center py-5">
//                     <Spinner animation="border" variant="primary" />
//                 </div>
//             ) : (
//                 <>
//                     <CustomTable
//                         data={filteredCountries}
//                         headers={["Country", "Currency"]}
//                         getRowData={(row) => [
//                             <>
//                                 {row.flag && (
//                                     <img
//                                         src={row.flag}
//                                         alt="Flag"
//                                         style={{ width: 30, height: 20, marginRight: 8 }}
//                                     />
//                                 )}
//                                 {row.name}
//                             </>,
//                             row.currency || "-",
//                         ]}
//                         onEdit={handleEdit}
//                         indexOfFirst={indexOfFirst}
//                         showDelete={false}   //  hide delete
//                     />

//                     <div className="d-flex justify-content-between align-items-center mt-2 flex-wrap">
//                         <div className="text-muted">
//                             Showing <strong>{indexOfFirst + 1}</strong> to{" "}
//                             <strong>{Math.min(indexOfFirst + limit, totalRecords)}</strong> of{" "}
//                             <strong>{totalRecords}</strong> entries
//                         </div>
//                         {renderPagination()}
//                     </div>
//                 </>
//             )}

//             {showModal && (
//                 <CountryAddEditModal
//                     show={showModal}
//                     handleClose={() => setShowModal(false)}
//                     fetchCountries={fetchCountries}
//                     editData={editData}
//                 />
//             )}
//         </div>
//     );
// };

// export default CountryContainer;
