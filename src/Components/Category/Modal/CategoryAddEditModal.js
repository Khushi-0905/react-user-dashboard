import React from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

/**
 * @description CategoryModal component for adding or editing categories.
 * It includes form validation for category name and description. 
 */

const CategoryModal = ({
    show,
    handleClose,
    handleSave,
    currentCategory,
    setCurrentCategory,
    errors,
    editIndex
}) => {

    return (
        <Modal
            show={show}
            onHide={handleClose}
            centered
            size="lg"
            key={editIndex !== null ? 'edit' : 'add'}
        >
            <Modal.Header closeButton>
                <Modal.Title>{editIndex !== null ? 'Edit Category' : 'Add Category'}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form noValidate>
                    <Form.Group controlId="formName" className="mb-3">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter category name"
                            value={currentCategory.name}
                            isInvalid={!!errors.name}
                            onChange={(e) =>
                                setCurrentCategory({ ...currentCategory, name: e.target.value })
                            }
                        />
                        <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group controlId="formDescription" className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <CKEditor
                            editor={ClassicEditor}
                            data={currentCategory.description}
                            onChange={(event, editor) => {
                                const data = editor.getData();
                                setCurrentCategory({ ...currentCategory, description: data });
                            }}
                        />
                        {errors.description && (
                            <div className="text-danger mt-1">{errors.description}</div>
                        )}
                    </Form.Group>
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="outline-primary" onClick={handleSave}>
                    {editIndex !== null ? 'Update' : 'Add'}
                </Button>
                <Button variant="outline-secondary" onClick={handleClose}>
                    Cancel
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default CategoryModal;