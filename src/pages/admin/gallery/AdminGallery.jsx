
import {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    Images,
    RefreshCw,
    Search,
    Trash2,
    Power,
    Plus,
    X,
    Upload,
} from "lucide-react";

import {
    getAdminGallery,
    uploadGalleryImage,
    updateGalleryImage,
    deleteGalleryImage,
} from "../../../services/adminGalleryService";

import "./AdminGallery.css";

export default function AdminGallery() {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [updatingId, setUpdatingId] = useState(null);

    const [showUploadForm, setShowUploadForm] = useState(false);
    const [uploading, setUploading] = useState(false);

    const [uploadForm, setUploadForm] = useState({
        title: "",
        caption: "",
        altText: "",
        category: "GENERAL",
        displayOrder: 0,
    });

    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState("");

    const fetchGallery = useCallback(async (isRefresh = false) => {
        try {
            setError("");

            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const data = await getAdminGallery();

            setImages(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load gallery images."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        let ignore = false;

        const loadGallery = async () => {
            try {
                setError("");
                setLoading(true);

                const data = await getAdminGallery();

                if (!ignore) {
                    setImages(Array.isArray(data) ? data : []);
                }
            } catch (err) {
                if (!ignore) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load gallery images."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadGallery();

        return () => {
            ignore = true;
        };
    }, []);

    const categories = useMemo(() => {
        return [
            ...new Set(
                images
                    .map((image) => image.category)
                    .filter(Boolean)
            ),
        ].sort();
    }, [images]);

    const filteredImages = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return images.filter((image) => {
            const matchesSearch = [
                image.title,
                image.caption,
                image.altText,
                image.category,
            ].some((value) =>
                value?.toLowerCase().includes(query)
            );

            const matchesCategory =
                categoryFilter === "ALL" ||
                image.category === categoryFilter;

            const matchesStatus =
                statusFilter === "ALL" ||
                (statusFilter === "ACTIVE" && image.active === true) ||
                (statusFilter === "INACTIVE" && image.active === false);

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [images, searchTerm, categoryFilter, statusFilter]);

    const activeCount = images.filter(
        (image) => image.active === true
    ).length;

    const handleToggleStatus = async (image) => {
        const nextStatus = !image.active;

        const confirmed = window.confirm(
            `Are you sure you want to ${nextStatus ? "activate" : "deactivate"
            } this image?`
        );

        if (!confirmed) return;

        try {
            setUpdatingId(image.id);
            setError("");

            const updated = await updateGalleryImage(image.id, {
                title: image.title,
                caption: image.caption,
                altText: image.altText,
                category: image.category,
                displayOrder: image.displayOrder,
                active: nextStatus,
            });

            setImages((current) =>
                current.map((item) =>
                    item.id === image.id ? updated : item
                )
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update image status."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const handleDelete = async (image) => {
        const confirmed = window.confirm(
            "Permanently delete this gallery image? This cannot be undone."
        );

        if (!confirmed) return;

        try {
            setUpdatingId(image.id);
            setError("");

            await deleteGalleryImage(image.id);

            setImages((current) =>
                current.filter((item) => item.id !== image.id)
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete gallery image."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image file.");
            event.target.value = "";
            return;
        }

        setError("");

        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    };

    const handleUploadFormChange = (event) => {
        const { name, value } = event.target;

        setUploadForm((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const resetUploadForm = () => {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        setShowUploadForm(false);

        setUploadForm({
            title: "",
            caption: "",
            altText: "",
            category: "GENERAL",
            displayOrder: 0,
        });

        setSelectedFile(null);
        setPreviewUrl("");

        setError("");
    };

    const handleUpload = async (event) => {
        event.preventDefault();

        if (!selectedFile) {
            setError("Please select an image.");
            return;
        }

        if (!uploadForm.altText.trim()) {
            setError("Alt text is required.");
            return;
        }

        if (!uploadForm.category.trim()) {
            setError("Category is required.");
            return;
        }

        if (
            uploadForm.displayOrder !== "" &&
            (
                !Number.isInteger(Number(uploadForm.displayOrder)) ||
                Number(uploadForm.displayOrder) < 0
            )
        ) {
            setError("Display order must be a non-negative integer.");
            return;
        }

        try {
            setUploading(true);
            setError("");

            const formData = new FormData();

            formData.append("file", selectedFile);

            formData.append(
                "details",
                new Blob(
                    [
                        JSON.stringify({
                            title: uploadForm.title.trim() || null,
                            caption: uploadForm.caption.trim() || null,
                            altText: uploadForm.altText.trim(),
                            category: uploadForm.category.trim(),
                            displayOrder:
                                uploadForm.displayOrder === ""
                                    ? null
                                    : Number(uploadForm.displayOrder),
                        }),
                    ],
                    { type: "application/json" }
                )
            );

            await uploadGalleryImage(formData);

            resetUploadForm();
            await fetchGallery(true);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to upload gallery image."
            );
        } finally {
            setUploading(false);
        }
    };

    return (
        <section className="admin-gallery">
            <header className="admin-gallery-header">
                <div>
                    <span className="admin-eyebrow">
                        CONTENT MANAGEMENT
                    </span>

                    <h1>Gallery Management</h1>

                    <p>
                        Manage the images displayed in your salon gallery.
                    </p>
                </div>

                <div className="admin-gallery-header-actions">
                    <button
                        type="button"
                        className="admin-gallery-refresh"
                        onClick={() => fetchGallery(true)}
                        disabled={loading || refreshing}
                    >
                        <RefreshCw
                            size={15}
                            className={refreshing ? "is-spinning" : ""}
                        />
                        Refresh
                    </button>

                    <button
                        type="button"
                        className="admin-gallery-upload-btn"
                        onClick={() => {
                            setError("");
                            setShowUploadForm(true);
                        }}
                        disabled={showUploadForm}
                    >
                        <Plus size={16} />
                        Add Image
                    </button>
                </div>
            </header>

            <div className="admin-gallery-stats">
                <div>
                    <Images size={20} />
                    <span>Total Images</span>
                    <strong>{images.length}</strong>
                </div>

                <div>
                    <Power size={20} />
                    <span>Active Images</span>
                    <strong>{activeCount}</strong>
                </div>

                <div>
                    <Images size={20} />
                    <span>Inactive Images</span>
                    <strong>{images.length - activeCount}</strong>
                </div>
            </div>

            {error && (
                <div className="admin-gallery-error" role="alert">
                    {error}
                </div>
            )}

            {showUploadForm && (
                <div className="admin-gallery-upload-panel">
                    <div className="admin-gallery-upload-heading">
                        <div>
                            <h2>Upload Gallery Image</h2>
                            <p>
                                Add a new image to your salon gallery.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={resetUploadForm}
                            disabled={uploading}
                            aria-label="Close upload form"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleUpload}>
                        <div className="admin-gallery-upload-layout">
                            <div className="admin-gallery-file-section">
                                <label htmlFor="gallery-file">
                                    Gallery Image *
                                </label>

                                <input
                                    id="gallery-file"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    required
                                    disabled={uploading}
                                />

                                {previewUrl && (
                                    <div className="admin-gallery-preview">
                                        <img
                                            src={previewUrl}
                                            alt="Selected gallery preview"
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="admin-gallery-fields">
                                <div className="admin-gallery-form-field">
                                    <label htmlFor="gallery-title">
                                        Title
                                    </label>

                                    <input
                                        id="gallery-title"
                                        name="title"
                                        value={uploadForm.title}
                                        onChange={handleUploadFormChange}
                                        maxLength={150}
                                        disabled={uploading}
                                    />
                                </div>

                                <div className="admin-gallery-form-field">
                                    <label htmlFor="gallery-caption">
                                        Caption
                                    </label>

                                    <textarea
                                        id="gallery-caption"
                                        name="caption"
                                        value={uploadForm.caption}
                                        onChange={handleUploadFormChange}
                                        maxLength={2000}
                                        rows={3}
                                        disabled={uploading}
                                    />
                                </div>

                                <div className="admin-gallery-form-field">
                                    <label htmlFor="gallery-alt">
                                        Alt Text *
                                    </label>

                                    <input
                                        id="gallery-alt"
                                        name="altText"
                                        value={uploadForm.altText}
                                        onChange={handleUploadFormChange}
                                        maxLength={255}
                                        required
                                        disabled={uploading}
                                    />
                                </div>

                                <div className="admin-gallery-form-row">
                                    <div className="admin-gallery-form-field">
                                        <label htmlFor="gallery-category">
                                            Category *
                                        </label>

                                        <input
                                            id="gallery-category"
                                            name="category"
                                            value={uploadForm.category}
                                            onChange={handleUploadFormChange}
                                            maxLength={40}
                                            required
                                            disabled={uploading}
                                        />
                                    </div>

                                    <div className="admin-gallery-form-field">
                                        <label htmlFor="gallery-order">
                                            Display Order
                                        </label>

                                        <input
                                            id="gallery-order"
                                            name="displayOrder"
                                            type="number"
                                            min="0"
                                            step="1"
                                            value={uploadForm.displayOrder}
                                            onChange={handleUploadFormChange}
                                            disabled={uploading}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="admin-gallery-form-actions">
                            <button
                                type="button"
                                onClick={resetUploadForm}
                                disabled={uploading}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={uploading || !selectedFile}
                            >
                                <Upload size={16} />
                                {uploading ? "Uploading..." : "Upload Image"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="admin-gallery-toolbar">
                <div className="admin-gallery-search">
                    <Search size={17} />

                    <input
                        type="search"
                        placeholder="Search gallery images..."
                        value={searchTerm}
                        onChange={(event) =>
                            setSearchTerm(event.target.value)
                        }
                        aria-label="Search gallery images"
                    />
                </div>

                <select
                    value={categoryFilter}
                    onChange={(event) =>
                        setCategoryFilter(event.target.value)
                    }
                    aria-label="Filter by category"
                >
                    <option value="ALL">All Categories</option>

                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

                <select
                    value={statusFilter}
                    onChange={(event) =>
                        setStatusFilter(event.target.value)
                    }
                    aria-label="Filter by status"
                >
                    <option value="ALL">All Status</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                </select>
            </div>

            <p className="admin-gallery-result-count">
                Showing {filteredImages.length} of {images.length} images
            </p>

            {loading ? (
                <div className="admin-gallery-loading">
                    <RefreshCw size={20} className="is-spinning" />
                    Loading gallery...
                </div>
            ) : filteredImages.length === 0 ? (
                <div className="admin-gallery-empty">
                    <Images size={32} />

                    <h3>
                        {images.length === 0
                            ? "No gallery images found"
                            : "No matching images"}
                    </h3>

                    <p>
                        {images.length === 0
                            ? "Upload your first salon gallery image."
                            : "Try changing your search or filters."}
                    </p>
                </div>
            ) : (
                <div className="admin-gallery-grid">
                    {filteredImages.map((image) => (
                        <article
                            className="admin-gallery-card"
                            key={image.id}
                        >
                            <div className="admin-gallery-image">
                                <img
                                    src={image.imageUrl}
                                    alt={image.altText}
                                    loading="lazy"
                                />

                                <span
                                    className={
                                        image.active
                                            ? "admin-gallery-status active"
                                            : "admin-gallery-status inactive"
                                    }
                                >
                                    {image.active ? "Active" : "Inactive"}
                                </span>
                            </div>

                            <div className="admin-gallery-card-content">
                                <div className="admin-gallery-card-heading">
                                    <h3>
                                        {image.title || "Untitled image"}
                                    </h3>

                                    <span>{image.category}</span>
                                </div>

                                <p>
                                    {image.caption || image.altText}
                                </p>

                                <div className="admin-gallery-card-meta">
                                    <span>
                                        Order: {image.displayOrder}
                                    </span>

                                    <span>ID: #{image.id}</span>
                                </div>

                                <div className="admin-gallery-card-actions">
                                    <button
                                        type="button"
                                        className="admin-gallery-toggle"
                                        onClick={() =>
                                            handleToggleStatus(image)
                                        }
                                        disabled={updatingId === image.id}
                                    >
                                        <Power size={14} />

                                        {image.active
                                            ? "Deactivate"
                                            : "Activate"}
                                    </button>

                                    <button
                                        type="button"
                                        className="admin-gallery-delete"
                                        onClick={() => handleDelete(image)}
                                        disabled={updatingId === image.id}
                                    >
                                        <Trash2 size={14} />
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}
