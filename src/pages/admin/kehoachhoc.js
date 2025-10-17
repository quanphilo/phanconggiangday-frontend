import { useState, useEffect } from 'react';
import ReactPaginate from 'react-paginate';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Select from 'react-select';
import { getMethod, postMethodPayload, deleteMethod, postMethod } from '../../services/request';

var size = 10;
var url = '';

const AdminKeHoachHoc = () => {
  const [items, setItems] = useState([]);
  const [itemList, setItemList] = useState([]);
  const [nganh, setNganh] = useState([]);
  const [selectedNganh, setSelectedNganh] = useState(null);
  const [khoaHoc, setKhoaHoc] = useState([]);
  const [selectedKhoaHoc, setSelectedKhoaHoc] = useState(null);
  const [labelBtn, setLabelBtn] = useState("Thêm kế hoạch học");
  const [pageCount, setPageCount] = useState(0);
  const [selectedKhoaHocSearch, setSelectedKhoaHocSearch] = useState(null);
  const [selectedNganhSearch, setSelectedNganhSearch] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const getKeHoachHoc = async () => {
      const response = await getMethod('/api/ke-hoach-hoc/all/findAll-page?size=' + size + '&sort=khoaHoc.id,desc' + '&page=' + 0);
      const result = await response.json();
      setItems(result.content);
      setPageCount(result.totalPages);
      url = '/api/ke-hoach-hoc/all/findAll-page?size=' + size + '&page=';
    };
    getKeHoachHoc();

    const getKeHoachHocList = async () => {
      const response = await getMethod('/api/ke-hoach-hoc/all/findAll-list');
      const result = await response.json();
      setItemList(result);
    };
    getKeHoachHocList();

    const getNganh = async () => {
      const response = await getMethod('/api/nganh/all/find-all');
      const result = await response.json();
      setNganh(result);
    };
    getNganh();

    const getKhoaHoc = async () => {
      const response = await getMethod('/api/khoa-hoc/all/find-all-list');
      const result = await response.json();
      setKhoaHoc(result);
    };
    getKhoaHoc();
  }, []);

  function clearData() {
    document.getElementById("idkhh").value = "";
    setLabelBtn("Thêm kế hoạch học");
  }

  function setData(item) {
    document.getElementById("idkhh").value = item.id;
    setSelectedNganh(item.nganh);
    setSelectedKhoaHoc(item.khoaHoc);
    setLabelBtn("Cập nhật kế hoạch học");
  }

  async function handleAddKeHoachHoc(event) {
    event.preventDefault();
    const payload = {
      id: event.target.elements.idkhh.value,
      nganh: { id: event.target.elements.nganh.value },
      khoaHoc: { id: event.target.elements.khoahoc.value },
    };
    const res = await postMethodPayload('/api/ke-hoach-hoc/admin/add', payload);
    const result = await res.json();
    if (res.status === 417) {
      toast.error(result.defaultMessage);
    }
    if (res.status < 300) {
      toast.success("Thành công!");
      reloadPage();
    }
  }

  async function deleteKeHoachHoc(id) {
    const con = window.confirm("Bạn chắc chắn muốn xóa kế hoạch học này?");
    if (!con) {
      return;
    }
    const response = await deleteMethod('/api/ke-hoach-hoc/admin/delete?id=' + id);
    if (response.status < 300) {
      toast.success("Xóa thành công!");
      reloadPage();
    }
    if (response.status === 417) {
      const result = await response.json();
      toast.warning(result.defaultMessage);
    }
  }

  const locKeHoach = async () => {
    let urlfi = '/api/ke-hoach-hoc/all/findAll-page?size=' + size;
    if (selectedKhoaHocSearch != null) {
      urlfi += '&khoaHocId=' + selectedKhoaHocSearch.id;
    }
    if (selectedNganhSearch != null) {
      urlfi += '&nganhId=' + selectedNganhSearch.id;
    }
    urlfi += '&page=';
    url = urlfi;
    const response = await getMethod(urlfi + 0);
    const result = await response.json();
    setItems(result.content);
    setPageCount(result.totalPages);
  };

  async function reloadPage() {
    const response = await getMethod('/api/ke-hoach-hoc/all/findAll-page?size=' + size + '&page=' + 0);
    const result = await response.json();
    setItems(result.content);
    setPageCount(result.totalPages);
    url = '/api/ke-hoach-hoc/all/findAll-page?size=' + size + '&page=';
    setSelectedKhoaHocSearch(null);
    setSelectedNganhSearch(null);
  }

  const handlePageClick = async (data) => {
    const currentPage = data.selected;
    const response = await getMethod(url + currentPage);
    const result = await response.json();
    setItems(result.content);
    setPageCount(result.totalPages);
  }

  async function handleCloneKeHoachHoc(event) {
    event.preventDefault();
    const fromId = event.target.elements.fromId.value;
    const toId = selectedItem.id;
    if (fromId === toId) {
      toast.error("Kế hoạch học không thể tự clone");
      return;
    }
    const con = window.confirm("Xác nhận clone kế hoạch học " + fromId + " sang kế hoạch học: " + toId);
    if (con === false) {
      return;
    }
    const res = await postMethod('/api/ke-hoach-hoc/admin/clone?fromId=' + fromId + '&toId=' + toId);
    if (res.status === 417) {
      const result = await res.json();
      toast.error(result.defaultMessage);
    }
    if (res.status < 300) {
      toast.success("Thành công!");
      reloadPage();
    }
  }

  return (
    <>
      <div className="headerpageadmin d-flex justify-content-between align-items-center p-3 bg-light border">
        <strong className="text-left"><i className='fa fa-users'></i> Quản Lý Kế Hoạch Học</strong>
        <div className="search-wrapper d-flex align-items-center">
          <div className="d-flex divngayadmin">
            <Select
              className="select-container"
              options={khoaHoc}
              onChange={setSelectedKhoaHocSearch}
              value={selectedKhoaHocSearch}
              getOptionLabel={(option) => option.tenKhoaHoc}
              getOptionValue={(option) => option.id}
              closeMenuOnSelect={false}
              placeholder="Chọn khóa học"
            />
            <Select
              className="select-container selectheader"
              options={nganh}
              onChange={setSelectedNganhSearch}
              value={selectedNganhSearch}
              getOptionLabel={(option) => option.tenNganh}
              getOptionValue={(option) => option.id}
              closeMenuOnSelect={false}
              placeholder="Chọn ngành"
            />
            <button onClick={locKeHoach} className="btn btn-primary selectheader">Lọc</button>
            <button onClick={() => reloadPage()} className="btn btn-primary selectheader"><i className="fa fa-refresh"></i></button>
          </div>
          <button onClick={clearData} data-bs-toggle="modal" data-bs-target="#addtk" className="btn btn-primary ms-2"><i className='fa fa-plus'></i></button>
       
          </div>
      </div>
      <div className="tablediv">
        <div className="headertable">
          <span className="lbtable">Danh sách kế hoạch học</span>
        </div>
        <div className="divcontenttable">
          <table id="example" className="table table-bordered">
            <thead>
              <tr>
                <th>Ngành</th>
                <th>Khóa học</th>
                <th>Số lượng chi tiết</th>
                <th>Số lượng học kỳ</th>
                <th>Chức năng</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => {
                return (
                  <tr key={item.id}>
                    <td>{item.nganh.tenNganh}</td>
                    <td>{item.khoaHoc.tenKhoaHoc}</td>
                    <td>{item.soLuongChiTietHoc}</td>
                    <td>{item.soLuongKyHoc}</td>
                    <td className="sticky-col">
                      <a
                        data-bs-toggle="modal"
                        data-bs-target="#addtk"
                        onClick={() => setData(item)}
                        href="#"
                        className="edit-btn"
                      >
                        <i className="fa fa-edit"></i>
                      </a>
                      <button onClick={() => deleteKeHoachHoc(item.id)} className="delete-btn">
                        <i className="fa fa-trash"></i>
                      </button>
                      <a href={'chi-tiet-hoc?kehoachhoc=' + item.id} className="edit-btn">
                        <i className="fa fa-book"></i>
                      </a>
                      {item.soLuongChiTietHoc > 0 ? '' : (
                        <a
                          data-bs-toggle="modal"
                          data-bs-target="#cloneKhh"
                          onClick={() => setSelectedItem(item)}
                          href="#"
                          className="edit-btn"
                        >
                          <i className="fa fa-clone"></i>
                        </a>
                      )}
                    </td>
                  </tr>
                );
              })}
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
      
      {/* Modal - Thêm hoặc Cập nhật kế hoạch học */}
      <div className="modal fade" id="addtk" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="false">
        <div className="modal-dialog" style={{ maxWidth: '400px', margin: 'auto' }}>
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title w-100 text-center" id="exampleModalLabel">{labelBtn}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleAddKeHoachHoc} style={{ padding: '20px' }}>
                <input name="idkhh" id="idkhh" type="hidden" className="form-control" />
                <label className="lb-form" style={{ marginBottom: '10px', display: 'block' }}>Ngành</label>
                <Select
                  className="select-container"
                  options={nganh}
                  onChange={setSelectedNganh}
                  value={selectedNganh}
                  getOptionLabel={(option) => option.tenNganh}
                  getOptionValue={(option) => option.id}
                  closeMenuOnSelect={false}
                  name="nganh"
                  placeholder="Chọn ngành"
                />
                <label className="lb-form" style={{ marginBottom: '10px', display: 'block' }}>Khóa học</label>
                <Select
                  className="select-container"
                  options={khoaHoc}
                  onChange={setSelectedKhoaHoc}
                  value={selectedKhoaHoc}
                  getOptionLabel={(option) => option.tenKhoaHoc}
                  getOptionValue={(option) => option.id}
                  closeMenuOnSelect={false}
                  name="khoahoc"
                  placeholder="Chọn khóa học"
                />
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <button type="submit" className="form-control btn btn-primary" style={{ width: '70%', marginTop: '30px' }}>
                    {labelBtn}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Modal - Clone kế hoạch học */}
      <div className="modal fade" id="cloneKhh" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="false">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Clone kế hoạch học cho ngành {selectedItem?.nganh.tenNganh}, {selectedItem?.khoaHoc.tenKhoaHoc}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body row">
              <form onSubmit={handleCloneKeHoachHoc} className="col-sm-6" style={{ margin: 'auto' }}>
                <input name="idkhh" id="idkhh" type="hidden" className="form-control" />
                <label className="lb-form">Chọn kế hoạch học muốn clone</label>
                <Select
                  className="select-container"
                  options={itemList}
                  getOptionLabel={(option) => option.nganh.tenNganh + ' - ' + option.khoaHoc.tenKhoaHoc}
                  getOptionValue={(option) => option.id}
                  closeMenuOnSelect={false}
                  name="fromId"
                  placeholder="Chọn id kế hoạch muốn clone"
                />
                <br /><br /><br />
                <button className="form-control btn btn-primary">Clone kế hoạch học</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminKeHoachHoc;
