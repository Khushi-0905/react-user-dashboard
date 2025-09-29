
import React from "react";
import { Table, Button } from "react-bootstrap";

const CustomTable = ({ data, headers, getRowData, indexOfFirst, renderActions }) => {
    return (
        <Table striped bordered hover responsive>
            <thead>
                <tr>
                    <th>#</th>
                    {headers.map((header, idx) => (
                        <th key={idx}>{header}</th>
                    ))}
                    {renderActions && <th>Action</th>}
                </tr>
            </thead>
            <tbody>
                {data.length > 0 ? (
                    data.map((row, idx) => (
                        <tr key={idx}>
                            <td>{indexOfFirst + idx + 1}</td>
                            {getRowData(row).map((cell, cellIdx) => (
                                <td key={cellIdx}>{cell}</td>
                            ))}
                            {renderActions && <td>{renderActions(row)}</td>}
                        </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={headers.length + 2} className="text-center">
                            No records found
                        </td>
                    </tr>
                )}
            </tbody>
        </Table>
    );
};

export default CustomTable;


// import React from "react";
// import { Table, Button } from "react-bootstrap";
// import { FaEdit, FaTrash } from "react-icons/fa";
// /**
//  * @description CustomTable component for displaying data in a table format.
//  */
// const CustomTable = ({
//     data = [],
//     headers = [],
//     getRowData,
//     onEdit,
//     onDelete,
//     indexOfFirst = 0,
// }) => {
//     return (
//         <Table hover responsive bordered className="align-middle">
//             <thead>
//                 <tr style={{ backgroundColor: "#1c1c1c", color: "#ffffffff" }}>
//                     <th className="fw-bold">#</th>
//                     {headers.map((header, index) => (
//                         <th key={index} className="fw-bold">{header}</th>
//                     ))}
//                     <th className="fw-bold">Actions</th>
//                 </tr>
//             </thead>
//             <tbody>
//                 {data.length === 0 ? (
//                     <tr>
//                         <td colSpan={headers.length + 2} className="text-center text-muted">
//                             No data found.
//                         </td>
//                     </tr>
//                 ) : (
//                     data.map((item, index) => (
//                         <tr key={item.id}>
//                             <td>{indexOfFirst + index + 1}</td>
//                             {getRowData(item).map((cell, i) => (
//                                 <td key={i}>{cell}</td>
//                             ))}
//                             <td>
//                                 <Button
//                                     variant="link"
//                                     className="text-warning p-0 me-2"
//                                     onClick={() => onEdit(item)}
//                                     title="Edit"
//                                 >
//                                     <FaEdit />
//                                 </Button>
//                                 <Button
//                                     variant="link"
//                                     className="text-danger p-0"
//                                     onClick={() => onDelete(item.id)}
//                                     title="Delete"
//                                 >
//                                     <FaTrash />
//                                 </Button>
//                             </td>
//                         </tr>
//                     ))
//                 )}

//             </tbody>
//         </Table>
//     );
// };

// export default CustomTable;
