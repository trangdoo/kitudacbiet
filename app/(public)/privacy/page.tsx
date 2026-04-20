import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";

export const metadata = {
  title: "Chính sách bảo mật — kitudacbiet.tv",
  description:
    "Chính sách bảo mật của kitudacbiet.tv — cách chúng tôi xử lý dữ liệu, cookie, quảng cáo và quyền của người dùng.",
};

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Chính sách bảo mật"
      updated="20/04/2026"
      description="Chúng tôi tôn trọng quyền riêng tư của bạn. Trang này giải thích cách kitudacbiet.tv thu thập, sử dụng và bảo vệ dữ liệu cá nhân."
    >
      <LegalSection heading="1. Thông tin chúng tôi thu thập">
        <p>
          Kitudacbiet được thiết kế để hoạt động gần như hoàn toàn trên trình
          duyệt của bạn. Chúng tôi chỉ thu thập tối thiểu thông tin sau:
        </p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="text-[color:var(--text)]">Dữ liệu kỹ thuật ẩn danh</strong>:
            địa chỉ IP, loại thiết bị, trình duyệt, hệ điều hành, ngôn ngữ — để
            phân tích lưu lượng và sửa lỗi.
          </li>
          <li>
            <strong className="text-[color:var(--text)]">Thông tin bạn cung cấp</strong>:
            khi bạn gửi form liên hệ (họ tên, email, số điện thoại, nội dung) —
            chỉ dùng để phản hồi bạn.
          </li>
          <li>
            <strong className="text-[color:var(--text)]">Cookie</strong>: xem
            mục 3.
          </li>
        </ul>
        <p>
          Chúng tôi <strong className="text-[color:var(--text)]">không</strong>{" "}
          lưu trữ văn bản bạn nhập vào công cụ generator — mọi biến đổi chạy
          hoàn toàn trên trình duyệt.
        </p>
      </LegalSection>

      <LegalSection heading="2. Cách chúng tôi sử dụng dữ liệu">
        <ul className="list-disc space-y-1.5 pl-6">
          <li>Vận hành và cải thiện Dịch vụ.</li>
          <li>Phân tích lưu lượng, hiệu suất, lỗi kỹ thuật.</li>
          <li>Phản hồi yêu cầu hỗ trợ / liên hệ.</li>
          <li>Hiển thị quảng cáo phù hợp (qua đối tác bên thứ ba).</li>
        </ul>
        <p>
          Chúng tôi không bán hoặc cho thuê dữ liệu cá nhân của bạn cho bên thứ
          ba.
        </p>
      </LegalSection>

      <LegalSection heading="3. Cookie & công nghệ tương tự">
        <p>
          Website sử dụng cookie cho các mục đích sau:
        </p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            <strong className="text-[color:var(--text)]">Cookie thiết yếu</strong>: ghi
            nhớ tùy chọn giao diện, trạng thái phiên — cần thiết để website
            hoạt động.
          </li>
          <li>
            <strong className="text-[color:var(--text)]">Cookie phân tích</strong>: giúp
            chúng tôi hiểu cách người dùng tương tác với trang (Google
            Analytics hoặc tương đương).
          </li>
          <li>
            <strong className="text-[color:var(--text)]">Cookie quảng cáo</strong>: dùng
            bởi đối tác để hiển thị quảng cáo phù hợp (Google AdSense hoặc
            tương đương).
          </li>
        </ul>
        <p>
          Bạn có thể tắt cookie trong cài đặt trình duyệt, nhưng một số tính
          năng có thể không hoạt động bình thường.
        </p>
      </LegalSection>

      <LegalSection heading="4. Quảng cáo từ đối tác">
        <p>
          Kitudacbiet có thể hiển thị quảng cáo từ{" "}
          <strong className="text-[color:var(--text)]">Google AdSense</strong>{" "}
          hoặc các mạng quảng cáo khác. Các đối tác này có thể sử dụng cookie
          và dữ liệu duyệt web để cá nhân hóa quảng cáo theo chính sách riêng
          của họ.
        </p>
      </LegalSection>

      <LegalSection heading="5. Quyền của người dùng">
        <p>Bạn có quyền:</p>
        <ul className="list-disc space-y-1.5 pl-6">
          <li>Yêu cầu xem, chỉnh sửa hoặc xoá dữ liệu cá nhân của mình.</li>
          <li>Rút lại sự đồng ý xử lý dữ liệu bất cứ lúc nào.</li>
          <li>Khiếu nại đến cơ quan bảo vệ dữ liệu cá nhân có thẩm quyền.</li>
        </ul>
        <p>
          Để thực hiện các quyền trên, vui lòng liên hệ qua email{" "}
          <a
            href="mailto:hello@kitudacbiet.tv"
            className="font-medium text-brand-600 transition-colors hover:text-accent-600"
          >
            hello@kitudacbiet.tv
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection heading="6. Bảo mật dữ liệu">
        <p>
          Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức hợp lý để bảo vệ
          dữ liệu khỏi truy cập trái phép, thay đổi, tiết lộ hoặc phá huỷ.
          Tuy nhiên, không có hệ thống nào an toàn tuyệt đối trên Internet.
        </p>
      </LegalSection>

      <LegalSection heading="7. Trẻ em dưới 13 tuổi">
        <p>
          Dịch vụ không hướng đến trẻ em dưới 13 tuổi. Chúng tôi không chủ
          động thu thập thông tin cá nhân của trẻ em. Nếu bạn tin rằng chúng
          tôi đã vô tình thu thập dữ liệu của trẻ em, vui lòng liên hệ để xoá
          bỏ.
        </p>
      </LegalSection>

      <LegalSection heading="8. Thay đổi chính sách">
        <p>
          Chính sách bảo mật có thể được cập nhật. Phiên bản mới sẽ có hiệu
          lực ngay khi đăng tải. Thay đổi quan trọng sẽ được thông báo nổi bật
          trên trang chủ.
        </p>
      </LegalSection>

      <LegalSection heading="9. Liên hệ">
        <p>
          Mọi câu hỏi về chính sách bảo mật xin gửi về email{" "}
          <a
            href="mailto:hello@kitudacbiet.tv"
            className="font-medium text-brand-600 transition-colors hover:text-accent-600"
          >
            hello@kitudacbiet.tv
          </a>{" "}
          hoặc qua{" "}
          <a
            href="/#lien-he"
            className="font-medium text-brand-600 transition-colors hover:text-accent-600"
          >
            form liên hệ
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
