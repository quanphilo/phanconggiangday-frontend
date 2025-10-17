import { useEffect } from 'react';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { postMethodPayload } from '../../services/request';

async function handleChangePass(event) {
    event.preventDefault();

    const oldPass = event.target.elements.oldpass.value.trim();
    const newPass = event.target.elements.newpass.value.trim();
    const renewPass = event.target.elements.renewpass.value.trim();

    // Kiểm tra nếu bất kỳ trường nào trống
    if (!oldPass || !newPass || !renewPass) {
        toast.warning("Vui lòng nhập đầy đủ thông tin");
        return;
    }

    // Kiểm tra nếu mật khẩu mới và xác nhận mật khẩu không trùng khớp
    if(newPass !== renewPass){
        toast.error("Mật khẩu xác nhận không trùng khớp");
        return;
    }

    const payload = {
        oldPass: oldPass,
        newPass: newPass
    };

    try {
        const res = await postMethodPayload('/api/user/user/change-password', payload);
        
        if (res.status === 417) {
            const result = await res.json();
            toast.warning(result.defaultMessage);
            return;
        }

        if(res.status < 300){
            Swal.fire({
                title: "Thông báo",
                text: "Đã đổi mật khẩu thành công! Hãy đăng nhập lại",
                icon: "success",
                confirmButtonText: "OK"
            }).then(() => {
                // Thực hiện hành động sau khi đổi mật khẩu thành công, ví dụ: đăng xuất người dùng
                window.location.href = '/login'; // Thay đổi đường dẫn tùy thuộc vào ứng dụng của bạn
            });
        } else {
            toast.error("Đổi mật khẩu thất bại! Vui lòng thử lại.");
        }
    } catch (error) {
        console.error("Error changing password:", error);
        toast.error("Đã xảy ra lỗi. Vui lòng thử lại sau.");
    }
};

function DoiMatKhau(){
    return(
        <div className="container mt-5">
            {/* Tiêu đề Đổi Mật Khẩu */}
            <h3 className="text-center mb-4">Đổi mật khẩu</h3>
            
            {/* Form đổi mật khẩu */}
            <div className="row justify-content-center">
                <div className="col-lg-6 col-md-8 col-sm-12">
                    <form onSubmit={handleChangePass} autoComplete="off">
                        {/* Mật khẩu hiện tại */}
                        <div className="form-group mb-3">
                            <label className="lb-form">Mật khẩu hiện tại *</label>
                            <input 
                                name="oldpass" 
                                type="password" 
                                className="form-control" 
                                placeholder="Nhập mật khẩu hiện tại"
                            />
                        </div>
                        
                        {/* Mật khẩu mới */}
                        <div className="form-group mb-3">
                            <label className="lb-form">Mật khẩu mới *</label>
                            <input 
                                name="newpass" 
                                type="password" 
                                className="form-control" 
                                placeholder="Nhập mật khẩu mới"
                            />
                        </div>
                        
                        {/* Xác nhận mật khẩu mới */}
                        <div className="form-group mb-4">
                            <label className="lb-form">Xác nhận mật khẩu mới *</label>
                            <input 
                                name="renewpass" 
                                type="password" 
                                className="form-control" 
                                placeholder="Nhập lại mật khẩu mới"
                            />
                        </div>
                        
                        {/* Nút submit */}
                        <button type="submit" className="btn btn-primary w-100">Lưu</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default DoiMatKhau;
