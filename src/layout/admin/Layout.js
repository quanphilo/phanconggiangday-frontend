import lich from '../../assest/images/lich.png'
import logo from '../../assest/images/logo.png'
import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


function Header({ children }) {
    const location = useLocation();

    // Kiểm tra đường dẫn hiện tại có phải là active không
    const isActive = (pathnames) => {
        return pathnames.includes(location.pathname) ? 'activenavbar' : '';
    };

    const [isCssLoaded, setCssLoaded] = useState(false);
    useEffect(() => {
        import('../admin/layout.scss').then(() => setCssLoaded(true));
    }, []);
    if (!isCssLoaded) {
        return <></>;
    }

    var user = window.localStorage.getItem("user");
    if (user != null) {
        user = JSON.parse(user);
    }

    function openClose() {
        document.getElementById("sidebar").classList.toggle("toggled");
        document.getElementById("page-content-wrapper").classList.toggle("toggled");
        document.getElementById("navbarmain").classList.toggle("navbarmainrom");
    }

    return (
        <div className="d-flex" id="wrapper">
            <nav id="sidebar" className="bg-dark">
                <div className="sidebar-header p-3 text-white">
                    <i className="fa fa-bars pointer" id="iconbaradmin" onClick={openClose}></i>
                    <img src={logo} className="imglogonavbar" />
                </div>
                <ul className="list-unstyled components">
                    <li className={isActive(["/admin/index", "/admin/add-bai-viet"])}>
                        <a href="#coltrangchu" data-bs-toggle="collapse" aria-expanded="false" className="dropdown-toggle text-white text-decoration-none">
                            <i className="fa fa-home"></i> Trang chủ
                        </a>
                        <ul className="collapse list-unstyleds" id="coltrangchu">
                            <li className="nav-item">
                                <a href="index" className="text-white text-decoration-none ps-4">
                                    <i className="fa fa-list"></i> Danh sách bài viết
                                </a>
                            </li>
                            <li className="nav-item">
                                <a href="add-bai-viet" className="text-white text-decoration-none ps-4">
                                    <i className="fa fa-plus"></i> Thêm bài viết
                                </a>
                            </li>
                        </ul>
                    </li>
                    <li className={isActive(["/admin/user"])} >
                            <a href="#coltaikhoan" data-bs-toggle="collapse" aria-expanded="false" className="dropdown-toggle text-white text-decoration-none">
                                <i className="fa fa-user"></i> Tài khoản
                            </a>
                            <ul className="collapse list-unstyleds" id="coltaikhoan">
                                <li className="nav-item">
                                    <a href="user" className="text-white text-decoration-none ps-4"><i className="fa fa-list"></i> Danh sách tài khoản</a>
                                </li>
                                <li className="nav-item">
                                    <a href="add-user" className="text-white text-decoration-none ps-4"><i className="fa fa-plus"></i> Thêm tài khoản</a>
                                </li>
                            </ul>
                    </li>

                    <li className={isActive(["/admin/add-hoc-phan", "/admin/hoc-phan"])}>
                        <a href="#colhocphan" data-bs-toggle="collapse" aria-expanded="false" class="dropdown-toggle text-white text-decoration-none">
                            <i class="fa fa-book"></i> Học phần
                        </a>
                        <ul class="collapse list-unstyleds" id="colhocphan">
                            <li class="nav-item">
                                <a href="hoc-phan" class="text-white text-decoration-none ps-4"><i class="fa fa-list"></i> Danh sách học phần</a>
                            </li>
                            <li class="nav-item">
                                <a href="add-hoc-phan" class="text-white text-decoration-none ps-4"><i class="fa fa-plus"></i> Thêm học phần</a>
                            </li>
                        </ul>
                    </li>
                    <li className={isActive(["/admin/giang-vien", "/admin/add-giang-vien"])}>
                        <a href="#colgiangvien" data-bs-toggle="collapse" aria-expanded="false" class="dropdown-toggle text-white text-decoration-none">
                            <i class="fa fa-user"></i> Giảng viên
                        </a>
                        <ul class="collapse list-unstyleds" id="colgiangvien">
                            <li class="nav-item">
                                <a href="giang-vien" class="text-white text-decoration-none ps-4"><i class="fa fa-list"></i> Danh sách giảng viên</a>
                            </li>
                            <li class="nav-item">
                                <a href="add-giang-vien" class="text-white text-decoration-none ps-4"><i class="fa fa-plus"></i> Thêm giảng viên</a>
                            </li>
                        </ul>
                    </li>
                    <li className={isActive(["/admin/ke-hoach", "/admin/add-ke-hoach", "/admin/chi-tiet-ke-hoach"])}>
                        <a href="#colkehoach" data-bs-toggle="collapse" aria-expanded="false" class="dropdown-toggle text-white text-decoration-none">
                            <i class="fa fa-calendar-check"></i> Kế hoạch mở môn
                        </a>
                        <ul class="collapse list-unstyleds" id="colkehoach">
                            <li class="nav-item">
                                <a href="ke-hoach" class="text-white text-decoration-none ps-4"><i class="fa fa-list"></i> Danh sách kế hoạch</a>
                            </li>
                            <li class="nav-item">
                                <a href="add-ke-hoach" class="text-white text-decoration-none ps-4"><i class="fa fa-plus"></i> Thêm kế hoạch</a>
                            </li>
                            <li class="nav-item">
                                <a href="chi-tiet-ke-hoach" class="text-white text-decoration-none ps-4"><i class="fa fa-list"></i> Chi tiết kế hoạch</a>
                            </li>
                        </ul>
                    </li>
                    <li className={isActive(["/admin/khoa-hoc"])}>
                        <a href="khoa-hoc" class="text-white text-decoration-none">
                            <i class="fa fa-graduation-cap"></i> Khóa học
                        </a>
                    </li>
                    <li className={isActive(["/admin/lop-hoc"])}>
                        <a href="lop-hoc" class="text-white text-decoration-none">
                            <i class="fa fa-graduation-cap"></i> Lớp học
                        </a>
                    </li>
                    <li className={isActive(["/admin/nam-hoc"])}>
                        <a href="nam-hoc" class="text-white text-decoration-none">
                            <i class="fa fa-calendar"></i> Năm học
                        </a>
                    </li>
                    <li className={isActive(["/admin/ke-hoach-hoc"])}>
                        <a href="ke-hoach-hoc" class="text-white text-decoration-none">
                            <i class="fa fa-calendar"></i> Kế hoạch học
                        </a>
                    </li>
                    <li className={isActive(["/admin/phan-cong"])}>
                        <a href="phan-cong" class="text-white text-decoration-none">
                            <i class="fa fa-bar-chart"></i> Thống kê
                        </a>
                    </li>

                    <li>
                        <a href="#" onClick={logout} className="text-white text-decoration-none">
                            <i className="fa fa-sign-out"></i> Đăng xuất
                        </a>
                    </li>
                </ul>
            </nav>

            <div id="page-content-wrapper" className="w-100">
                <nav id='navbarmain' className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
                    <div className="container-fluid">
                        <button className="btn btn-link" id="menu-toggle"><i className="fas fa-bars" onClick={openClose}></i></button>
                        <div className="dropdown ms-auto">
                            <a className="nav-link dropdown-toggle position-relative" href="#" role="button" id="notificationDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                <i className="fa-solid fa-bell"></i>
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    4
                                </span>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="notificationDropdown">
                                <li><a className="dropdown-item" href="#">Bình luận mới trên bài viết của bạn</a></li>
                                <li><a className="dropdown-item" href="#">Người dùng mới đã đăng ký</a></li>
                                <li><a className="dropdown-item" href="#">Hệ thống có bản cập nhật mới</a></li>
                                <li><hr className="dropdown-divider" /></li>
                                <li><a className="dropdown-item" href="#">Xem tất cả thông báo</a></li>
                            </ul>

                        </div>

                        <div className="dropdown ms-3">
                            <a className="dropdown-toggle d-flex align-items-center text-decoration-none" href="#" role="button" id="userDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                <span className="navbar-text me-2">Xin chào: {user?.fullName}</span>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                                <li><a className="dropdown-item" href="#">Cập nhật thông tin</a></li>
                                <li onClick={logout}><a className="dropdown-item" href="#">Đăng xuất</a></li>
                            </ul>
                        </div>
                    </div>
                </nav>

                <div className="container-fluid py-4" id='mainpageadmin'>
                    {children}
                </div>
            </div>
        </div>
    );
}

async function checkAdmin() {
    var token = localStorage.getItem("token");
    var url = 'http://localhost:8080/api/admin/check-role-admin';
    const response = await fetch(url, {
        headers: new Headers({
            'Authorization': 'Bearer ' + token
        })
    });
    if (response.status > 300) {
        window.location.replace('../login')
    }
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.replace('../login')
}

export default Header;
