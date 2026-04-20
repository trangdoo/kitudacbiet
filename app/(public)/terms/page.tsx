import { LegalLayout, LegalSection } from "@/components/legal/LegalLayout";

export const metadata = {
  title: "Điều khoản sử dụng — kitudacbiet.tv",
  description:
    "Điều khoản sử dụng dịch vụ kitudacbiet.tv: tạo ký tự đặc biệt, tên game, font Unicode miễn phí.",
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Điều khoản sử dụng"
      updated="20/04/2026"
      description="Bằng việc truy cập và sử dụng kitudacbiet.tv, bạn đồng ý tuân thủ các điều khoản dưới đây. Vui lòng đọc kỹ trước khi sử dụng."
    >
      <LegalSection heading="1. Chấp nhận điều khoản">
        <p>
          Bằng việc truy cập website{" "}
          <strong className="text-[color:var(--text)]">kitudacbiet.tv</strong>{" "}
          (sau đây gọi là &quot;Dịch vụ&quot;), bạn xác nhận đã đọc, hiểu và
          đồng ý tuân theo toàn bộ Điều khoản sử dụng này. Nếu không đồng ý với
          bất kỳ phần nào, vui lòng ngừng sử dụng Dịch vụ.
        </p>
      </LegalSection>

      <LegalSection heading="2. Mô tả dịch vụ">
        <p>
          Kitudacbiet cung cấp miễn phí các công cụ tạo ký tự đặc biệt, font
          chữ Unicode, nickname game và các tiện ích liên quan. Toàn bộ quá
          trình biến đổi văn bản được xử lý trên trình duyệt của bạn — chúng
          tôi không lưu trữ nội dung bạn nhập.
        </p>
      </LegalSection>

      <LegalSection heading="3. Quyền và trách nhiệm của người dùng">
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            Được sử dụng miễn phí toàn bộ công cụ cho mục đích cá nhân và
            thương mại.
          </li>
          <li>
            Không sử dụng Dịch vụ để tạo nội dung vi phạm pháp luật Việt Nam,
            nội dung xúc phạm, lừa đảo hoặc xâm phạm quyền của người khác.
          </li>
          <li>
            Không dùng bot, script tự động để gửi lượng truy cập lớn gây ảnh
            hưởng đến hạ tầng.
          </li>
          <li>
            Không sao chép, phân phối lại mã nguồn, giao diện hoặc dữ liệu của
            website khi chưa được phép.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="4. Sở hữu trí tuệ">
        <p>
          Giao diện, logo, mã nguồn, văn bản mô tả, thương hiệu{" "}
          <strong className="text-[color:var(--text)]">Kitudacbiet</strong>{" "}
          thuộc quyền sở hữu của chúng tôi. Các ký tự Unicode là chuẩn quốc tế
          (Unicode Consortium) và không thuộc sở hữu của bất kỳ ai.
        </p>
      </LegalSection>

      <LegalSection heading="5. Giới hạn trách nhiệm">
        <ul className="list-disc space-y-1.5 pl-6">
          <li>
            Dịch vụ được cung cấp &quot;nguyên trạng&quot; (as-is), không bảo
            đảm không có lỗi hoặc gián đoạn.
          </li>
          <li>
            Chúng tôi không chịu trách nhiệm nếu một số ký tự không hiển thị
            đúng trên một số nền tảng hoặc game do hạn chế kỹ thuật.
          </li>
          <li>
            Người dùng tự chịu trách nhiệm về nội dung tạo ra và cách sử dụng
            trong game, MXH, hoặc dịch vụ bên thứ ba.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="6. Quảng cáo">
        <p>
          Website có thể hiển thị quảng cáo từ đối tác để duy trì hoạt động.
          Chúng tôi không chịu trách nhiệm về nội dung hoặc chất lượng sản
          phẩm/dịch vụ được quảng cáo.
        </p>
      </LegalSection>

      <LegalSection heading="7. Thay đổi điều khoản">
        <p>
          Chúng tôi có quyền cập nhật Điều khoản sử dụng bất cứ lúc nào. Phiên
          bản mới sẽ có hiệu lực ngay khi đăng tải trên trang này. Bạn nên kiểm
          tra định kỳ để nắm thông tin mới nhất.
        </p>
      </LegalSection>

      <LegalSection heading="8. Luật áp dụng">
        <p>
          Điều khoản này được điều chỉnh bởi luật pháp Việt Nam. Mọi tranh
          chấp phát sinh sẽ được giải quyết tại cơ quan có thẩm quyền tại Việt
          Nam.
        </p>
      </LegalSection>

      <LegalSection heading="9. Liên hệ">
        <p>
          Mọi thắc mắc vui lòng gửi về email{" "}
          <a
            href="mailto:hello@kitudacbiet.tv"
            className="font-medium text-brand-600 transition-colors hover:text-accent-600"
          >
            hello@kitudacbiet.tv
          </a>{" "}
          hoặc qua form ở mục{" "}
          <a
            href="/#lien-he"
            className="font-medium text-brand-600 transition-colors hover:text-accent-600"
          >
            Liên hệ
          </a>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
