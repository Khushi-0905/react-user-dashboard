import { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../../Services/userService";
import { Button, Image, Form, Spinner } from "react-bootstrap";
import Swal from "sweetalert2";
import UserDetailsModal from "./Modal/UserDetailModal";
import UserWizardModal from "./Modal/UserWizardModal";
import CustomTable from "../Common/CustomTable";
import { FaEdit, FaTrash } from "react-icons/fa";

/**
 * @description UserContainer component for managing users with server-side pagination & search.
 */
const UserContainer = () => {
    const [usersData, setUsersData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showWizard, setShowWizard] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const [search, setSearch] = useState("");
    const [entries, setEntries] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalUsers, setTotalUsers] = useState(0);

    useEffect(() => {
        fetchAllUsers();
    }, [entries, currentPage, search]);

    const fetchAllUsers = () => {
        setLoading(true);

        const skip = (currentPage - 1) * entries;

        getAllUsers({ limit: entries, skip, search })
            .then((res) => {
                setUsersData(res.data.users || []);
                setTotalUsers(res.data.total || 0);
            })
            .catch((err) => {
                console.error("Error fetching users:", err);
            })
            .finally(() => setLoading(false));
    };

    const deleteUserDetails = (id) => {
        const userToDelete = usersData.find((user) => user.id === id);
        Swal.fire({
            title: "Are you sure?",
            text: `Delete user: ${userToDelete?.firstName || "this user"}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete",
        }).then((result) => {
            if (result.isConfirmed) {
                setLoading(true);
                deleteUser(id)
                    .then(() => {
                        Swal.fire({
                            title: "Deleted!",
                            text: "User has been deleted.",
                            icon: "success",
                            showConfirmButton: false, // 🔥 removes OK button
                            timer: 1000,              // auto close
                        });
                        fetchAllUsers();
                    })
                    .catch((error) => {
                        console.error("Error deleting user:", error);
                        Swal.fire({
                            title: "Error",
                            text: "Could not delete user.",
                            icon: "error",
                            showConfirmButton: false, // 🔥 removes OK button
                            timer: 2000,
                        });
                    });
            }
        });
    };


    const handleNameClick = (user) => {
        setSelectedUser(user);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedUser(null);
    };

    const totalPages = Math.ceil(totalUsers / entries);

    // Helper to get visible page numbers
    const getPageNumbers = () => {
        const maxVisible = 5; // show at most 5 page buttons
        let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
        let end = Math.min(totalPages, start + maxVisible - 1);

        if (end - start < maxVisible - 1) {
            start = Math.max(1, end - maxVisible + 1);
        }

        const pages = [];
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    };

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
                    {[5, 10, 20, 50, 100].map((opt) => (
                        <option key={opt} value={opt}>
                            {opt}
                        </option>
                    ))}
                </Form.Select>

                <div className="d-flex gap-2 align-items-center">
                    <Form.Control
                        type="text"
                        placeholder="Search by name, email or phone..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                        style={{ maxWidth: "250px" }}
                    />
                    <Button variant="outline-primary" onClick={() => setShowWizard(true)}>Add</Button>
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
                        data={usersData}
                        headers={["Name", "Email", "Phone"]}
                        indexOfFirst={(currentPage - 1) * entries}
                        getRowData={(user) => [
                            <span
                                style={{ cursor: "pointer" }}
                                onClick={() => handleNameClick(user)}
                            >
                                <Image
                                    src={user.image || "https://via.placeholder.com/40"}
                                    roundedCircle
                                    width={40}
                                    height={40}
                                    className="me-2"
                                />
                                {user.firstName} {user.lastName}
                            </span>,
                            user.email,
                            user.phone,
                        ]}
                        renderActions={(user) => (
                            <>
                                <Button
                                    variant="link"
                                    className="text-warning p-0 me-2"
                                    onClick={() =>
                                        Swal.fire("Read Only", "Edit is disabled in this demo.", "info")
                                    }
                                    title="Edit"
                                >
                                    <FaEdit />
                                </Button>
                                <Button
                                    variant="link"
                                    className="text-danger p-0"
                                    onClick={() => deleteUserDetails(user.id)}
                                    title="Delete"
                                >
                                    <FaTrash />
                                </Button>
                            </>
                        )}
                    />

                    {/* Entries count + Pagination */}
                    <div className="d-flex justify-content-between align-items-center mt-2">
                        <div className="text-muted">
                            Showing{" "}
                            {usersData.length === 0
                                ? 0
                                : (currentPage - 1) * entries + 1}{" "}
                            to{" "}
                            {Math.min(currentPage * entries, totalUsers)} of{" "}
                            {totalUsers} entries
                        </div>

                        {totalPages > 1 && (
                            <nav aria-label="Page navigation">
                                <ul className="pagination mb-0">
                                    {/* Previous */}
                                    <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                        <button
                                            className="page-link"
                                            onClick={() => setCurrentPage(currentPage - 1)}
                                            disabled={currentPage === 1}
                                        >
                                            &laquo;
                                        </button>
                                    </li>

                                    {/* Page numbers */}
                                    {getPageNumbers().map((page) => (
                                        <li
                                            key={page}
                                            className={`page-item ${currentPage === page ? "active" : ""}`}
                                        >
                                            <button
                                                className="page-link"
                                                onClick={() => setCurrentPage(page)}
                                            >
                                                {page}
                                            </button>
                                        </li>
                                    ))}

                                    {/* Next */}
                                    <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                                        <button
                                            className="page-link"
                                            onClick={() => setCurrentPage(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                        >
                                            &raquo;
                                        </button>
                                    </li>
                                </ul>
                            </nav>
                        )}
                    </div >
                </>
            )}

            {/* Modals */}
            <UserDetailsModal
                show={showModal}
                onHide={handleCloseModal}
                user={selectedUser}
            />

            <UserWizardModal
                show={showWizard}
                handleClose={() => setShowWizard(false)}
                handleSave={(newUserData) => {
                    console.log("Saved New User:", newUserData);
                    setShowWizard(false);
                    fetchAllUsers();
                }}
            />
        </div >
    );
};

export default UserContainer;
