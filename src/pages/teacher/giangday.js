import { useState, useEffect } from 'react'
import ReactPaginate from 'react-paginate';
import {toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import $ from 'jquery'; 
import Swal from 'sweetalert2'
import {getMethod,postMethodPayload, deleteMethod} from '../../services/request';
import Select from 'react-select';



async function handleAddGiangDay(event) {
    event.preventDefault();
    
    const payload = {
        loaiNhom:event.target.elements.loaiNhom.value,
        hocPhan: {
            id:event.target.elements.hocphan.value
        },
    };
    const res = await postMethodPayload('/api/giang-vien-hoc-phan/teacher/add', payload);
    if (res.status == 417) {
        var result = await res.json()
        toast.warning(result.defaultMessage);
    }
    if(res.status < 300){
        Swal.fire({
            title: "Thông báo",
            text: "Thêm thành công!",
            preConfirm: () => {
                window.location.reload();
            }
        });
    }
};

var size = 10
var url = '';
const TBMGiangDay = ()=>{
    const [items, setItems] = useState([]);
    const [monHoc, setMonHoc] = useState([]);
    const [teacher, setTeacher] = useState(null);
    const [pageCount, setpageCount] = useState(0);
    useEffect(()=>{
        const getGiangDay = async() =>{
            var response = await getMethod('/api/giang-vien-hoc-phan/teacher/hoc-phan-cua-toi?&size='+size+'&page='+0)
            var result = await response.json();
            setItems(result.content)
            setpageCount(result.totalPages)
            url = '/api/giang-vien-hoc-phan/teacher/hoc-phan-cua-toi?&size='+size+'&page='
        };
        getGiangDay();
        const getSelect = async() =>{
            var response = await getMethod('/api/hoc-phan/teacher/find-by-giang-vien-bo-mon')
            var result = await response.json();
            setMonHoc(result)
        };
        getSelect();
        const getInfor = async() =>{
            var response = await getMethod("/api/giang-vien/teacher/thong-tin-cua-toi")
            var result = await response.json();
            setTeacher(result)
        };
        getInfor();
    }, []);

    const handlePageClick = async (data)=>{
        var currentPage = data.selected
        var response = await getMethod(url+currentPage)
        var result = await response.json();
        setItems(result.content)
        setpageCount(result.totalPages)
    }

    async function deleteGiangDay(id){
        var con = window.confirm("Bạn chắc chắn muốn xóa học phần giảng dạy này?");
        if (con == false) {
            return;
        }
        var response = await deleteMethod('/api/giang-vien-hoc-phan/teacher/delete?id='+id)
        if (response.status < 300) {
            toast.success("xóa thành công!");
            var response = await getMethod('/api/giang-vien-hoc-phan/teacher/hoc-phan-cua-toi?&size='+size+'&page='+0)
            var result = await response.json();
            setItems(result.content)
            setpageCount(result.totalPages)
            url = '/api/giang-vien-hoc-phan/teacher/hoc-phan-cua-toi?&size='+size+'&page='
        }
        if (response.status == 417) {
            var result = await response.json()
            toast.warning(result.defaultMessage);
        }
    }


    return (
        <>
            <div class="headerpageadmin d-flex justify-content-between align-items-center p-3 bg-light border">
                <strong class="text-left"><i className='fa fa-users'></i> Học Phần giảng dạy {teacher?.boMon.tenBoMon}</strong>
                <div class="search-wrapper d-flex align-items-center">
                    <button  data-bs-toggle="modal" data-bs-target="#addtk" className='btn btn-primary selectheader'><i class="fa fa-plus"></i></button>
                </div>
            </div>
            <div class="tablediv">
                <div class="headertable">
                    <span class="lbtable">Danh sách học phần giảng dạy </span>
                </div>
                <div class="divcontenttable">
                    <table id="example" class="table table-bordered">
                        <thead>
                            <tr>
                                <th>Mã học phần</th>
                                <th>Tên học phần</th>
                                <th>Số tín chỉ</th>
                                <th>Số tiết lý thuyết</th>
                                <th>Số tiết thực hành</th>
                                <th>Loại nhóm dạy</th>
                                <th>Xóa</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item=>{
                                return  <tr>
                                    <td>{item.hocPhan.maHP}</td>
                                    <td>{item.hocPhan.tenHP}</td>
                                    <td>{item.hocPhan.soTinChi}</td>
                                    <td>{item.hocPhan.soTietLyThuyet}</td>
                                    <td>{item.hocPhan.soTietThucHanh}</td>
                                    <td>{item.loaiNhom}</td>
                                    <td class="sticky-col">
                                        <button onClick={()=>deleteGiangDay(item.id)} class="delete-btn"><i className='fa fa-trash'></i></button>
                                    </td>
                                </tr>
                            }))}
                        </tbody>
                    </table>

 
                    <ReactPaginate
                        marginPagesDisplayed={2}
                        pageCount={pageCount}
                        onPageChange={handlePageClick}
                        containerClassName="pagination justify-content-center"
                        pageClassName="page-item"
                        pageLinkClassName="page-link"
                        previousClassName="page-item"
                        previousLinkClassName="page-link"
                        nextClassName="page-item"
                        nextLinkClassName="page-link"
                        breakClassName="page-item"
                        breakLinkClassName="page-link"
                        previousLabel="Trang trước"
                        nextLabel="Trang sau"
                        activeClassName="active"
                    />
                </div>
            </div>
            <div class="modal fade" id="addtk" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="false">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div className="modal-header w-100">
                            <h5 className="modal-title" id="exampleModalLabel" style={{ marginLeft: "15%" }}>
                                Thêm môn học giảng dạy {teacher?.boMon.tenBoMon}
                            </h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>

                        <div class="modal-body row">
                            <form method='post' onSubmit={handleAddGiangDay} className='row'>
                                <div className="form-group">
                                   <label class="lb-form">Chọn học phần giảng dạy</label>
                                        <div className="select-wrapper">
                                            <Select
                                                className="select-container"
                                                options={monHoc}
                                                getOptionLabel={(option) => option.maHP + " - " + option.tenHP}
                                                getOptionValue={(option) => option.id}
                                                closeMenuOnSelect={false}
                                                name='hocphan'
                                                placeholder="Chọn học phần"
                                            />
                                        </div>
                                </div>
                                <div className="form-group">
                                    <label class="lb-form">Loại nhóm dạy</label>
                                    <div className="select-wrapper">
                                        <select name='loaiNhom' className='form-control'>
                                            <option value='ALL'>Lý thuyết + Thực hành</option>
                                            <option value='LT'>Lý thuyết</option>
                                            <option value='TH'>Thực hành</option>
                                        </select>
                                    </div>
                                </div>
                                <div className='col-sm-4'></div>
                                <div className='col-sm-4'>
                                    <label class="lb-form" dangerouslySetInnerHTML={{__html:'&ThinSpace;'}}></label>
                                    <button className='btn btn-primary form-control'>Thêm</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default TBMGiangDay;