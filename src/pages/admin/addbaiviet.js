import { useState, useEffect, useRef } from 'react';
import Swal from 'sweetalert2';
import { getMethod, postMethodPayload, uploadSingleFile } from '../../services/request';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Editor } from '@tinymce/tinymce-react';

const AdminAddBaiViet = () => {
    const [blog, setBlog] = useState(null); // Lưu thông tin blog
    const [description, setDescription] = useState(''); // Lưu nội dung bài viết
    const [linkbanner, setLinkbanner] = useState(''); // Lưu link ảnh
    const [isEditMode, setIsEditMode] = useState(false); // Kiểm tra xem là sửa hay thêm mới bài viết
    const editorRef = useRef(null);

    useEffect(() => {
        const getBlog = async () => {
            const uls = new URL(document.URL);
            const id = uls.searchParams.get("id"); // Lấy id từ URL

            if (id) {  // Nếu có id trong URL, là chế độ sửa
                const response = await getMethod(`/api/bai-viet/public/findById?id=${id}`);
                const result = await response.json();
                if (result) {
                    setBlog(result);
                    setDescription(result.noiDung);  // Lưu nội dung để khi chỉnh sửa
                    setLinkbanner(result.anh);  // Lưu ảnh banner
                    setIsEditMode(true); // Chuyển sang chế độ sửa
                } else {
                    toast.error("Không tìm thấy bài viết!");
                    setIsEditMode(false); // Nếu không tìm thấy bài viết, chuyển sang chế độ thêm mới
                }
            } else {
                setIsEditMode(false); // Nếu không có id thì là chế độ thêm mới
            }
        };
        getBlog();
    }, []);  // Chỉ chạy khi component được render lần đầu

    const handleEditorChange = (content) => {
        setDescription(content);  // Cập nhật nội dung bài viết khi editor thay đổi
    };

    const saveBlog = async (event) => {
        event.preventDefault();
        document.getElementById("loading").style.display = 'block';

        const uls = new URL(document.URL);
        const id = uls.searchParams.get("id");

        // Upload ảnh nếu có
        const ims = await uploadSingleFile(document.getElementById("imgbanner"));
        const bannerLink = ims ? ims : linkbanner;

        const blogData = {
            "id": id || null,  // Nếu có id thì sử dụng id hiện tại, nếu không thì truyền null để thêm mới
            "tieuDe": event.target.elements.title.value,
            "moTa": event.target.elements.description.value,
            "noiDung": description,
            "anh": bannerLink,
        };

        const response = await postMethodPayload(isEditMode ? '/api/bai-viet/admin/update' : '/api/bai-viet/admin/add', blogData);

        if (response.status < 300) {
            Swal.fire({
                title: "Thông báo",
                text: "Thêm/cập nhật thành công!",
                preConfirm: () => {
                    window.location.href = 'index';
                }
            });
        } else {
            toast.error("Thêm/ sửa bài viết thất bại");
            document.getElementById("loading").style.display = 'none';
        }
    };

    if (!blog && isEditMode) {
        return <div>Đang tải...</div>; // Nếu đang ở chế độ sửa và chưa tải xong dữ liệu
    }

    return (
        <>
            <div className="col-sm-12 header-sps">
                <div className="title-add-admin">
                    <h4>{isEditMode ? 'Cập nhật bài viết' : 'Thêm bài viết'}</h4>
                </div>
            </div>
            <div className="col-sm-12">
                <div className="form-add">
                    <form className="row" onSubmit={saveBlog} method="post">
                        <div className="col-md-4 col-sm-12 col-12">
                            <label className="lb-form">Tiêu đề blog</label>
                            <input 
                                defaultValue={blog ? blog.tieuDe : ''}  // Hiển thị tiêu đề nếu có
                                name="title" 
                                type="text" 
                                className="form-control"
                                required
                            />
                            <label className="lb-form">Ảnh bài viết</label>
                            <input id="imgbanner" type="file" className="form-control" />
                            {blog && <img id="imgpreview" className="imgadmin" src={linkbanner} alt="Ảnh bài viết" />}
                            <label className="lb-form">Mô tả</label>
                            <textarea 
                                defaultValue={blog ? blog.moTa : ''}  // Hiển thị mô tả nếu có
                                name="description" 
                                className="form-control"
                                required
                            />
                            <div id="loading">
                                <div className="bar1 bar"></div>
                            </div>
                            <br /><br />
                            <button className="btn btn-primary form-control">{isEditMode ? 'Cập nhật' : 'Thêm mới'}</button>
                        </div>
                        <div className="col-md-8 col-sm-12 col-12">
                            <label className="lb-form lbmotadv">Nội dung bài viết</label>
                            <Editor
                                name="editor"
                                tinymceScriptSrc="https://cdn.tiny.cloud/1/f6s0gxhkpepxkws8jawvfwtj0l9lv0xjgq1swbv4lgcy3au3/tinymce/6/tinymce.min.js"
                                onInit={(evt, editor) => editorRef.current = editor}
                                initialValue={blog ? blog.noiDung : ''}  // Hiển thị nội dung nếu có
                                onEditorChange={handleEditorChange}
                            />
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default AdminAddBaiViet;
