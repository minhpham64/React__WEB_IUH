import { useState, useEffect } from "react";
import "../bootstrap-6.0.0-alpha.2-dist/css/bootstrap.min.css";
import "../bootstrap-6.0.0-alpha.2-dist/js/bootstrap.bundle.min.js";

import "./WebIUH.css";
import {
  Bold,
  MapPin,
  ShieldCheck,
  Users,
  ChartNoAxesCombined,
} from "lucide-react";

import Logo from "./assets/logo.png";
import CucSoHuu from "./assets/CucSo.webp";

function Header() {
  const [isHover, setIsHover] = useState("");
  return (
    <div>
      <div id="header" className="row mb-0  sticky-top">
        <div
          className="col w-100 d-flex align-content-center align-items-center sticky-top"
          style={{
            height: "60px",
            backgroundColor: "rgb(245, 242, 240)",
            marginLeft: "0px",
          }}
        >
          <p
            className=" ms-5 mb-0 text-center  text-bg-secondary"
            style={{ fontSize: "20px", fontWeight: "lighter" }}
          >
            Hội thảo SHTT 2026
          </p>
        </div>
      </div>

      <div
        className="row mt-2 w-100 align-items-center"
        style={{ height: "100px" }}
      >
        <div className="col-2"></div>
        <div className="col-4">
          <div
            style={{
              backgroundImage: `url(${Logo})`,
              backgroundSize: "100% 100%",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              height: "70px",
              width: "240px",
            }}
          ></div>
        </div>
        <div className="col-4 d-flex align-items-center ">
          <ul className="navbar-nav flex-row align-items-center gap-5">
            <li className="nav-item ">
              <a href="#gioithieu" className="nav-link">
                Giới thiệu
              </a>
            </li>
            <li className="nav-item ">
              <a href="#chuongtrinh" className="nav-link">
                Chương trình
              </a>
            </li>
            <li className="nav-item ">
              <a href="#lienhe" className="nav-link">
                Liên hệ
              </a>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-primary fw-bold "
                onMouseEnter={() => setIsHover("dk")}
                onMouseLeave={() => setIsHover(null)}
                style={{
                  height: "55px",
                  width: "200px",
                  transform: isHover === "dk" ? "scale(1.05)" : "scale(1)",
                  marginBottom: isHover === "dk" ? "5px" : "0px",
                  color: isHover === "dk" ? "gray" : "white",
                }}
              >
                Đăng ký tham dự
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Hội thảo sở hữu trí tuệ */}
      <div
        className="row w-100 mt-2"
        style={{
          background:
            "linear-gradient(45deg, rgb(9, 46, 80), rgb(43, 99, 154))",
          height: "600px",
        }}
      >
        <div className="col-2"></div>
        <div className="col-5 " style={{ marginTop: "50px" }}>
          <p
            className="text-uppercase"
            style={{
              color: "rgb(158, 233, 245)",
              fontSize: "15px",
              fontWeight: 600,
              wordSpacing: "4px",
            }}
          >
            <span style={{ fontSize: "30px" }}> — </span>Hội thảo sở hữu trí tuệ
            2026
          </p>
          <p
            style={{
              color: "white",
              fontSize: "45px",
              fontWeight: 700,
            }}
          >
            Chuyển hóa kết quả nghiên cứu thành{" "}
            <span style={{ color: "rgb(158, 233, 245)" }}>tài sản trí tuệ</span>
          </p>
          <p
            style={{
              color: "rgb(210, 216, 220)",
              fontSize: "24px",
              fontWeight: 400,
            }}
          >
            Bảo hộ và khai thác
          </p>
          <p
            style={{
              color: "white",
              fontSize: "18px",
              fontWeight: 400,
            }}
          >
            Kết nối tri thức, bảo vệ sáng tạo và khai mở giá trị từ nghiên cứu
            khoa học cùng <br /> chuyên gia Cục Sở hữu trí tuệ.
          </p>

          {/* Nút đăng ký */}
          <button
            className="btn  fw-bold mb-5"
            onMouseEnter={() => setIsHover("dk1")}
            onMouseLeave={() => setIsHover(null)}
            style={{
              background:
                isHover === "dk1" ? "rgb(250, 223, 179)" : "rgb(255, 211, 139)",
              color: "rgb(9, 46, 80)",
              height: "50px",
              width: "200px",
              transition: "all 0.2s ease",
              transform:
                isHover === "dk1"
                  ? "translateY(-5px) scale(1.05)"
                  : "translateY(0) scale(1)",
            }}
          >
            Đăng ký tham dự
          </button>
          <button
            className="btn fw-bold ms-5 mb-5"
            onMouseEnter={() => setIsHover("xem")}
            onMouseLeave={() => setIsHover(null)}
            style={{
              height: "50px",
              width: "200px",
              border: "1px solid white",
              backgroundColor:
                isHover === "xem" ? "rgb(36, 77, 116)" : "transparent",
              transition: "all 0.2s ease",
              transform:
                isHover === "xem"
                  ? "translateY(-5px) scale(1.05)"
                  : "translateY(0) scale(1)",
              color: isHover === "xem" ? "gray" : "white",
            }}
          >
            Xem chương trình
          </button>
          <p
            style={{
              color: "white",
              fontSize: "14px",
              fontWeight: 400,
            }}
          >
            Đăng ký trước ngày{" "}
            <span
              style={{
                color: "white",
                fontSize: "14px",
                fontWeight: 800,
              }}
            >
              12/12/2026
            </span>
          </p>
        </div>
        {/* Thứ năm 17 */}
        <div className="col-3 d-flex align-items-center">
          <div
            className="h-75 position-relative"
            style={{
              marginLeft: "80px",
              border: "1px solid white",
              background: "rgb(16, 57, 89)",
              width: "85%",
              borderRadius: "30px",
              padding: "30px",
            }}
          >
            <div
              className="position-absolute"
              style={{
                top: "-3.5px", // Kéo lên một nửa chiều cao (7px / 2) để nằm giữa border
                left: "30px", // Cách lề trái 30px
                width: "45px", // Độ dài thanh
                height: "7px", // Độ dày thanh
                borderRadius: "999px",
                backgroundColor: "rgb(255, 211, 139)", // Màu vàng đồng bộ với nút
              }}
            ></div>
            <p
              className="text-uppercase mb-0"
              style={{ color: "white", fontWeight: 200 }}
            >
              thứ năm
            </p>
            <p
              style={{
                color: "rgb(255, 211, 139)",
                fontWeight: 700,
                fontSize: "105px",
              }}
            >
              17
            </p>
            <p
              style={{
                color: "white",
                fontWeight: 700,
                fontSize: "24px",
                marginTop: "-30px",
              }}
            >
              Tháng 12 · 2026
            </p>
            <hr style={{ border: "0.3px dashed white" }} />
            <p
              style={{
                color: "white",
                fontWeight: 700,
                fontSize: "26px",
              }}
            >
              07:30 – 16:00
            </p>
            <p
              style={{
                color: "white",
                fontWeight: 700,
                fontSize: "18px",
              }}
            >
              Hội trường E3.2
            </p>
            <p
              style={{
                color: "white",
                fontWeight: 200,
                fontSize: "16px",
              }}
            >
              Trường Đại học Công nghiệp <br /> TP. Hồ Chí Minh
            </p>
          </div>
        </div>
      </div>

      {/*  */}
      <div
        className="row w-100"
        style={{ height: "100px", background: "rgb(241, 246, 250)" }}
      >
        <div className="col-2"></div>
        <div className="col-5 d-flex align-items-center position-relative">
          <div>
            <MapPin size={24} style={{ color: "rgb(76, 111, 237)" }} />
            <span style={{ marginLeft: "10px", color: "gray" }}>Địa điểm</span>
            <p style={{ marginLeft: "28px", fontWeight: "bold" }}>
              12 Nguyễn Văn Bảo, phường Hạnh Thông, TP. Hồ Chí Minh
            </p>
            <div
              className="position-absolute"
              style={{
                top: "25%", // Kéo lên một nửa chiều cao (7px / 2) để nằm giữa border
                left: "99%", // Cách lề trái 30px
                width: "1px",
                height: "50%",
                backgroundColor: "rgba(0, 0, 0, 0.15)",
              }}
            ></div>
          </div>
        </div>
        <div className="col-3 d-flex align-items-center position-relative">
          <div>
            <Users size={24} style={{ color: "rgb(76, 111, 237)" }} />
            <span style={{ marginLeft: "10px", color: "gray" }}>
              Quy mô dự kiến
            </span>
            <p style={{ marginLeft: "28px", fontWeight: "bold" }}>
              300 - 400 đại biểu
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function NoiDung() {
  return (
    <div>
      <div
        id="gioithieu"
        className="row w-100"
        style={{ height: "450px", marginTop: "70px" }}
      >
        <div className="col-2"></div>
        <div className="col-5 pe-5">
          <p
            className="text-uppercase h4 "
            style={{ color: "rgb(91, 94, 98)", fontWeight: 650 }}
          >
            từ nghiên cứu đến ứng dụng
          </p>
          <p
            className="mt-5 h2"
            style={{ color: "rgb(20, 50, 77)", fontWeight: 650 }}
          >
            Để mỗi ý tưởng có cơ hội trở thành <br /> tài sản.
          </p>
          <p
            className="mt-5 "
            style={{
              color: "rgb(91, 94, 98)",
              fontWeight: 400,
              fontSize: "16px",
              width: "80%",
            }}
          >
            Kết quả nghiên cứu, đồ án tốt nghiệp và đề tài khoa học là nguồn tài
            sản trí tuệ tiềm năng. Hiểu đúng cách bảo hộ và khai thác giúp mở
            rộng giá trị của những thành quả sáng tạo.
          </p>
          <p
            className="mt-5 "
            style={{
              color: "rgb(91, 94, 98)",
              fontWeight: 400,
              fontSize: "16px",
              width: "80%",
            }}
          >
            Hội thảo dành cho sinh viên, cán bộ, giảng viên, đại biểu các cơ sở
            giáo dục thuộc Mạng lưới Trung tâm Hỗ trợ Công nghệ và Đổi mới
            (TISC) và khách mời ngoài trường.
          </p>
        </div>
        {/* Khung */}
        <div className="col-3 ms-0 d-flex ps-0">
          <div
            className="h-75 position-relative "
            style={{
              marginLeft: "-30px",
              border: "0.5px solid rgb(194, 201, 211)",
              width: "110%",
              height: "80%",
              borderRadius: "30px",
              padding: "30px",
            }}
          >
            <p
              className="text-uppercase h5"
              style={{ color: "rgb(91, 94, 98)", fontWeight: 700 }}
            >
              Phối hợp tổ chức
            </p>
            <div
              className="mt-5"
              style={{
                backgroundImage: `url(${Logo})`,
                backgroundSize: "100% 100%",
                backgroundRepeat: "no-repeat",
                height: "60px",
                width: "200px",
              }}
            ></div>
            <p className="h5 mt-3" style={{ width: "62%" }}>
              Trường Đại học Công nghiệp TP. Hồ Chí Minh
            </p>
            <p style={{ color: "rgb(91, 94, 98)", fontWeight: 400 }}>
              Industrial University of Ho Chi Minh City
            </p>
            <hr />
            <div
              className="mt-5 d-flex position-relative"
              style={{
                backgroundImage: `url(${CucSoHuu})`,
                backgroundSize: "100% 100%",
                backgroundRepeat: "no-repeat",
                height: "80px",
                width: "80px",
              }}
            ></div>
            <h5
              className="position-absolute"
              style={{ marginLeft: "90px", top: "72%" }}
            >
              Cục Sở hữu trí tuệ
              <p
                className="mt-3"
                style={{ color: "rgb(91, 94, 98)", fontWeight: 400 }}
              >
                Bộ Khoa học và Công nghệ
              </p>
            </h5>
          </div>
        </div>
      </div>
      {/*  */}
      <div
        className="row w-100 position-relative"
        style={{ height: "400px", background: "rgb(241, 246, 250)" }}
      >
        <div className="row w-100 mb-0">
          <div className="col-2" style={{ marginTop: "50px" }}></div>
          <div className="col-5" style={{ marginTop: "70px" }}>
            <p
              className="text-uppercase"
              style={{ color: "rgb(66, 138, 186)", fontWeight: 700 }}
            >
              Nội dung trọng tâm
            </p>
            <h2 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
              Bảo hộ đúng. Khai thác hiệu quả.
            </h2>
          </div>
          <div className="col-3" style={{ marginTop: "100px" }}>
            <p style={{ color: "rgb(91, 94, 98)", fontWeight: 400 }}>
              Ba chủ đề gắn với quá trình hình thành, xác lập quyền và khai thác
              tài sản trí tuệ.
            </p>
          </div>
        </div>
        <div className="row w-100 ">
          <div className="col-2"></div>
          <div className="col-8">
            <div className="row w-100 gap-5 ">
              <div
                className="col pt-5"
                style={{ borderTop: "3px solid rgb(116, 170, 208)" }}
              >
                <ShieldCheck size={35} color="#0b66a3" strokeWidth={1.8} />
                <h4 className="pt-3 fw-bold">Lộ trình bảo hộ</h4>
                <p className="pt-3 fw-light">
                  Điều kiện, thủ tục và những sai lầm thường gặp khi bảo hộ sáng
                  chế, giải pháp hữu ích, kiểu dáng công nghiệp và nhãn hiệu.
                </p>
              </div>
              <div
                className="col pt-5"
                style={{ borderTop: "3px solid rgb(116, 170, 208)" }}
              >
                <Users size={35} color="#0b66a3" strokeWidth={1.8} />
                <h4 className="mt-3 fw-bold">
                  Quyền sở hữu kết quả nghiên cứu
                </h4>
                <p className="pt-3 fw-light">
                  Quyền sở hữu trong hợp tác giữa sinh viên, giảng viên và doanh
                  nghiệp: đồ án, thực tập, đề tài và ý tưởng khởi nghiệp.
                </p>
              </div>
              <div
                className="col pt-5"
                style={{ borderTop: "3px solid rgb(116, 170, 208)" }}
              >
                <ChartNoAxesCombined
                  size={35}
                  color="#0b66a3"
                  strokeWidth={1.8}
                />
                <h4 className="mt-3 fw-bold">Khai thác tài sản trí tuệ</h4>
                <p className="pt-3 fw-light">
                  Kinh nghiệm thực tiễn từ doanh nghiệp về khai thác tài sản trí
                  tuệ; trao đổi và thảo luận cùng các chuyên gia
                </p>
              </div>
            </div>
          </div>
          <div className="col-2"></div>
        </div>
      </div>
    </div>
  );
}

function ChuongTrinhHoiThoa() {
  const [select, setSelect] = useState("sang");
  return (
    <div>
      <div id="chuongtrinh" className="row" style={{ marginTop: "50px" }}>
        <div className="col-2"></div>
        <div className="col-8">
          <div className="row pb-5">
            <div className="col-7 ">
              <p
                className="text-uppercase h6"
                style={{ color: "rgb(66, 138, 186)", fontWeight: 700 }}
              >
                Thứ Năm · 17/12/2026
              </p>
              <h1 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
                Chương trình hội thảo
              </h1>
            </div>
            <div className="col-5  d-flex">
              <div
                className="mt-5 ms-auto gap-1 d-flex align-items-center justify-content-center"
                style={{
                  background: "rgb(241, 246, 250)",
                  width: "350px",
                  height: "60px",
                  borderRadius: "10px",
                }}
              >
                <button
                  style={{
                    background:
                      select === "sang"
                        ? "rgb(9, 46, 80)"
                        : "rgb(241, 246, 250)",
                    width: "48%",
                    height: "80%",
                    borderRadius: "10px",
                    border: "0px",
                    color: select === "sang" ? "white" : "gray",
                    fontWeight: 600,
                    transition: "all 0.5s ease",
                  }}
                  onClick={() => {
                    setSelect("sang");
                  }}
                >
                  Buổi sáng · Hội thảo
                </button>
                <button
                  style={{
                    background:
                      select === "chieu"
                        ? "rgb(9, 46, 80)"
                        : "rgb(241, 246, 250)",
                    width: "49%",
                    height: "80%",
                    borderRadius: "10px",
                    border: "0px",
                    color: select === "chieu" ? "white" : "gray",
                    fontWeight: 600,
                    transition: "all 0.5s ease",
                  }}
                  onClick={() => {
                    setSelect("chieu");
                  }}
                >
                  Buổi chiều · Tập huấn
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="col-2"></div>
      </div>
      <div>{select === "sang" ? <BuoiSang /> : <BuoiChieu />}</div>
    </div>
  );
}
function BenLeHoiThao() {
  return (
    <div>
      <div
        className="row"
        style={{ background: "rgb(9, 46, 80)", height: "200px" }}
      >
        <div className="col-2"></div>
        <div
          className="col-8"
          style={{ marginTop: "50px", marginBottom: "50px" }}
        >
          <p
            className="text-uppercase h5"
            style={{ color: "rgb(146, 231, 255)", fontWeight: 700 }}
          >
            Bên lề hội thảo
          </p>
          <div className="row">
            <div className="col">
              <h2 className="text-light fw-bolder" style={{ color: "white" }}>
                Thêm kết nối. <br /> Thêm trải nghiệm.
              </h2>
            </div>
            <div
              className="col ps-5 h-25"
              style={{ borderLeft: "3px solid rgb(23, 101, 123)" }}
            >
              <h5
                className="fw-bolder"
                style={{
                  color: "white",
                }}
              >
                Gian hàng trưng bày{" "}
                <p className="mt-5 fw-light">
                  Khám phá các sản phẩm tài sản trí tuệ.
                </p>
              </h5>
            </div>
          </div>
        </div>
        <div className="col-2"></div>
      </div>
      <div className="row" style={{ marginTop: "80px", marginBottom: "80px" }}>
        <div className="col-2"></div>
        <div className="col-8">
          <p
            className="text-uppercase h6"
            style={{ color: "rgb(66, 138, 186)", fontWeight: 700 }}
          >
            Thông tin tham dự
          </p>
          <p
            className="text-uppercase h2 mt-5"
            style={{ color: "rgb(33, 63, 90)", fontWeight: 700 }}
          >
            Gặp gỡ tại IUH
          </p>
          <div
            className="row w-100 mt-5 p-5"
            style={{
              border: "1px solid rgb(228, 229, 231)",
              borderRadius: "10px",
            }}
          >
            {" "}
            <p
              className="text-uppercase h6"
              style={{ color: "rgb(66, 138, 186)", fontWeight: 700 }}
            >
              Tham dự trực tiếp
            </p>
            <p
              className=" h5 mt-5"
              style={{ color: "rgb(33, 63, 90)", fontWeight: 700 }}
            >
              Hội trường E3.2
            </p>
            <p
              className="h5 mt-5"
              style={{ color: "rgb(33, 63, 90)", fontWeight: 700 }}
            >
              Trường Đại học Công nghiệp TP. Hồ Chí Minh
            </p>
            <p className="mt-5 fw-light">
              12 Nguyễn Văn Bảo, phường Hạnh Thông, TP. Hồ Chí Minh.
            </p>
            <hr />
            <p className="mt-5 fw-light">
              Đón đại biểu từ <span style={{ fontWeight: 700 }}>07:30</span>.
              Chương trình khai mạc lúc{" "}
              <span style={{ fontWeight: 700 }}>08:15</span>.
            </p>
          </div>
        </div>
        <div className="col-2"></div>
      </div>

      {/*  */}

      <div
        id="lienhe"
        className="row w-100"
        style={{
          marginTop: "50px",
          marginBottom: "50px",
          background: "rgb(234, 244, 251)",
          height: "300px",
        }}
      >
        <div className="col-2"></div>
        <div className="col-8">
          <div
            className="row"
            style={{ paddingTop: "50px", paddingBottom: "50px" }}
          >
            <div className="col-7">
              <p
                className="text-uppercase h5 mt-5"
                style={{ color: "gray", fontWeight: 700 }}
              >
                Hội thảo SHTT 2026
              </p>
              <p
                className=" h3 mt-5"
                style={{ color: "rgb(33, 63, 90)", fontWeight: 700 }}
              >
                Cùng mở rộng giá trị <br /> của những ý tưởng sáng tạo.
              </p>
              <p className="mt-5 fw-light">
                Ban Tổ chức trân trọng kính mời quý Thầy Cô, quý đại biểu và các
                bạn sinh viên đăng ký tham dự.
              </p>
            </div>
            <div className="col d-flex align-items-center justify-content-center">
              <div
                className="ms-auto p-5"
                style={{
                  height: "80%",
                  width: "75%",
                  background: "white",
                  border: "1px solid rgb(209, 211, 212)",
                  borderRadius: "10px",
                }}
              >
                <button
                  className="btn btn-primary w-100 "
                  style={{ height: "35%", fontWeight: 700 }}
                >
                  Đăng ký tham dự
                </button>
                <p className="fw-light text-center pt-5">
                  Vui lòng đăng ký trước ngày
                </p>
                <p
                  className="fw-bolder text-center"
                  style={{ marginTop: "-10px" }}
                >
                  12/12/2026
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-2"></div>
      </div>
      <div className="row" style={{ marginTop: "50px" }}>
        <div className="col-2"></div>
        <div
          className="col-4"
          style={{
            marginTop: "20px",
            marginBottom: "20px",
            borderRight: "3px solid rgb(5, 66, 170)",
          }}
        >
          <p
            className="text-uppercase h5"
            style={{ color: "gray", fontWeight: 600 }}
          >
            Thông tin liên hệ
          </p>
          <p
            className=" h2 mt-5"
            style={{ color: "rgb(33, 63, 90)", fontWeight: 700 }}
          >
            Kết nối với Ban Tổ chức
          </p>
          <p className="mt-5 fw-light">
            Hỗ trợ thông tin chương trình và đăng ký tham dự.
          </p>
        </div>
        <div
          className="col-4"
          style={{ marginTop: "20px", marginBottom: "20px" }}
        >
          <p className="fw-light ms-5">
            Phòng Quản lý Khoa học và Hợp tác Quốc tế <br /> Trường Đại học Công
            nghiệp TP. Hồ Chí Minh
          </p>
          <a
            href=""
            className="mt-5 ms-5 h4"
            style={{ color: "rgb(65, 125, 177)", fontWeight: 700 }}
          >
            028. 3894 0390
          </a>{" "}
          <span className="fw-light mt-5"> · Máy lẻ 278</span>
        </div>
        <div className="col-2"></div>
        <hr />
      </div>
      <div className="row">
        <div className="col-2"></div>
        <div className="col-4">
          <p className="mt-5 fw-light">IUH · Hội thảo Sở hữu trí tuệ 2026</p>
        </div>
        <div className="col-4 d-flex">
          <a
            href="#header"
            className="ms-auto text-secondary"
            style={{ color: "gray" }}
          >
            Về đầu trang
          </a>
        </div>
        <div className="col-2"></div>
      </div>
      <div
        className="row w-100"
        style={{ height: "100px", backgroundColor: "rgb(245, 242, 240)" }}
      ></div>
    </div>
  );
}

function BuoiChieu() {
  return (
    <div>
      <div className="row w-100 ">
        <div className="col-2"></div>
        <div className="col-8">
          <div className="row">
            <div
              className="col d-flex align-items-center ps-5 pe-5"
              style={{
                background: "rgb(241, 246, 250)",
                height: "70px",
                borderRadius: "10px",
              }}
            >
              <h4 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
                Buổi chiều — Lớp tập huấn
              </h4>
              <p
                className="text-uppercase h5 ms-auto"
                style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
              >
                14:00 – 16:00
              </p>
            </div>
          </div>
          <div
            className="row w-100 mt-5"
            style={{
              border: "1px solid rgb(228, 229, 231)",
              borderRadius: "10px",
            }}
          >
            <div className="col p-5">
              <h5 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
                Đưa kiến thức vào thực hành
              </h5>
              <p className="fw-light mt-5">
                Lớp tập huấn do chuyên gia Cục Sở hữu trí tuệ trực tiếp hướng
                dẫn, gồm hai nội dung:
              </p>
              <div className="row w-100 gap-5 mt-5">
                <div
                  className="col p-5"
                  style={{
                    background: "rgb(241, 246, 250)",
                    height: "150px",
                    borderRadius: "10px",
                  }}
                >
                  <h4 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
                    Kỹ năng viết bản mô tả sáng chế
                  </h4>
                  <p className="fw-light mt-5">
                    Hướng dẫn về cách viết bản mô tả sáng chế trong quá trình
                    chuẩn bị hồ sơ bảo hộ.
                  </p>
                </div>
                <div
                  className="col p-5"
                  style={{
                    background: "rgb(241, 246, 250)",
                    height: "150px",
                    borderRadius: "10px",
                  }}
                >
                  <h4 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
                    Quy trình nộp đơn và chuyển giao quyền sở hữu
                  </h4>
                  <p className="fw-light mt-5">
                    Hướng dẫn quy trình nộp đơn và chuyển giao quyền sở hữu tài
                    sản trí tuệ.
                  </p>
                </div>
                <hr />
                <h5 style={{ color: "rgb(61, 72, 82)", fontWeight: 700 }}>
                  Cán bộ Cục Sở hữu trí tuệ tham gia:{" "}
                  <span className="fw-light">
                    Lê Văn Tùng và Bùi Khánh Linh
                  </span>
                </h5>
              </div>
            </div>
          </div>
          <p className="mt-5 fw-light" style={{ marginBottom: "80px" }}>
            Nội dung về kinh nghiệm khai thác tài sản trí tuệ từ doanh nghiệp và
            chuyên gia thực hiện đang ở mức dự kiến theo chương trình.
          </p>
        </div>
        <div className="col-2"></div>
      </div>
    </div>
  );
}

function BuoiSang() {
  return (
    <div className="row w-100" style={{ marginTop: "30px" }}>
      <div className="col-2"></div>
      <div className="col-8">
        <div className="row">
          <div
            className="col d-flex align-items-center ps-5 pe-5"
            style={{
              background: "rgb(241, 246, 250)",
              height: "70px",
              borderRadius: "10px",
            }}
          >
            <h4 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
              Buổi sáng — Hội thảo
            </h4>
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              07:30 – 12:00
            </p>
          </div>
        </div>
        <div className="row p-5 border-bottom">
          <div className="col-2">
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              07:30 – 08:15
            </p>
          </div>
          <div className="col-10">
            <h5 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
              Đăng ký đại biểu, tham quan gian hàng trưng bày
            </h5>
            <p className=" fw-light">
              Phòng Quản lý Khoa học và Hợp tác Quốc tế; Đoàn Thanh niên Nhà
              trường
            </p>
          </div>
        </div>
        <div className="row p-5 border-bottom">
          <div className="col-2">
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              08:15 – 08:30
            </p>
          </div>
          <div className="col-10 ">
            <h5 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
              Phát biểu khai mạc Hội thảo
            </h5>
            <p className=" fw-light">
              Đại diện Cục Sở hữu trí tuệ; Ban Giám hiệu Trường Đại học Công
              nghiệp TP. Hồ Chí Minh
            </p>
          </div>
        </div>
        <div className="row p-5 border-bottom">
          <div className="col-2">
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              08:30 – 09:15
            </p>
          </div>
          <div className="col-10">
            {" "}
            <h5 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
              Lộ trình bảo hộ sáng chế, giải pháp hữu ích, kiểu dáng công nghiệp
              và nhãn hiệu: điều kiện, thủ tục, những sai lầm thường gặp
            </h5>
            <p className=" fw-light">
              Lê Văn Tùng — Thẩm định viên sáng chế, Phòng Điện tử - Viễn thông
              (Trung tâm Thẩm định Sáng chế), Cục Sở hữu trí tuệ
            </p>
          </div>
        </div>
        <div className="row p-5 border-bottom">
          <div className="col-2">
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              09:15 – 10:00
            </p>
          </div>
          <div className="col-10">
            <h5 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
              Quyền sở hữu kết quả nghiên cứu trong hợp tác giữa sinh viên,
              giảng viên và doanh nghiệp: đồ án, thực tập, hợp tác đề tài và bảo
              vệ ý tưởng khởi nghiệp
            </h5>
            <p className=" fw-light">
              Bùi Khánh Linh — Chuyên viên Trung tâm Nghiên cứu, Đào tạo và Hỗ
              trợ, Tư vấn, Cục Sở hữu trí tuệ
            </p>
          </div>
        </div>
        <div
          className="row p-5 border-bottom"
          style={{
            background: "rgb(241, 246, 250)",
          }}
        >
          <div className="col-2">
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              10:00 – 10:15
            </p>
          </div>
          <div className="col-10">
            <p className=" fw-light">Nghỉ giải lao</p>
          </div>
        </div>
        <div className="row p-5 border-bottom">
          <div className="col-2">
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              10:15 – 11:00
            </p>
          </div>
          <div className="col-10">
            <h5 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
              Kinh nghiệm thực tiễn từ doanh nghiệp về khai thác tài sản trí tuệ
              <mark
                className="rounded-2 px-2 py-1 ms-2"
                style={{
                  backgroundColor: "#eef4f8",
                  color: "#3b5d7a",
                  fontSize: "13px",
                }}
              >
                Dự kiến
              </mark>
            </h5>

            <p className=" fw-light">Chuyên gia doanh nghiệp (dự kiến)</p>
          </div>
        </div>
        <div className="row p-5 border-bottom">
          <div className="col-2">
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              11:00 – 11:45
            </p>
          </div>
          <div className="col-10">
            {" "}
            <h5 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
              Trao đổi, thảo luận
            </h5>
            <p className=" fw-light">
              Ban Giám hiệu và các chuyên gia Cục Sở hữu trí tuệ
            </p>
          </div>
        </div>
        <div className="row p-5 border-bottom">
          <div className="col-2">
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              11:45 – 12:00
            </p>
          </div>
          <div className="col-10">
            {" "}
            <h5 style={{ color: "rgb(33, 62, 87)", fontWeight: 700 }}>
              Kết luận, bế mạc
            </h5>
            <p className=" fw-light">Ban Tổ chức; Ban Giám hiệu</p>
          </div>
        </div>
        <div
          className="row p-5 border-bottom"
          style={{
            background: "rgb(241, 246, 250)",
          }}
        >
          <div className="col-2">
            <p
              className="text-uppercase h5 ms-auto"
              style={{ color: "rgb(17, 92, 143)", fontWeight: 700 }}
            >
              12:00 – 14:00
            </p>
          </div>
          <div className="col-10">
            <p className=" fw-light">Nghỉ trưa</p>
          </div>
        </div>
        <p className="mt-5 fw-light" style={{ marginBottom: "80px" }}>
          Nội dung về kinh nghiệm khai thác tài sản trí tuệ từ doanh nghiệp và
          chuyên gia thực hiện đang ở mức dự kiến theo chương trình.
        </p>
      </div>

      <div className="col-2"></div>
    </div>
  );
}

function WebIUH() {
  return (
    <div className=" ms-0" id="header">
      <Header />
      <NoiDung />
      <ChuongTrinhHoiThoa />
      <BenLeHoiThao />
    </div>
  );
}

export default WebIUH;
