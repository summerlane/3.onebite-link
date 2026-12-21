import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "개인정보 처리방침",
  "한입 링크에서 처리하는 개인정보와 보유 기간, 이용자의 권리 및 문의 방법을 안내합니다.",
  "/privacy",
);

const SERVICE_NAME = "한입 링크";
const OPERATOR_NAME = "이규화(개인)";
const CONTACT_EMAIL = "punkwagon@gmail.com";
const EFFECTIVE_DATE = "2026-12-21";

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 bg-white text-gray-800 break-keep [overflow-wrap:anywhere]">
      <Link href="/" className="mb-6 inline-block font-bold text-teal-700 hover:underline">
        한입 링크
      </Link>
      <div className="mb-10 border-b border-gray-200 pb-6">
        <h1 className="text-3xl font-bold tracking-tight">
          개인정보 처리방침
        </h1>
        <p className="mt-3 text-sm text-gray-600">
          시행일:{" "}
          <time dateTime={EFFECTIVE_DATE}>{EFFECTIVE_DATE}</time>
        </p>
      </div>

      <div className="mb-10 leading-relaxed">
        <p>
          {OPERATOR_NAME}이 운영하는 {SERVICE_NAME}는 정보주체의 자유와
          권리 보호를 위해 「개인정보 보호법」 및 관계 법령이 정한
          바를 준수하여, 적법하게 개인정보를 처리하고 안전하게
          관리하고 있습니다. 이에 <a className="underline" href="https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1006185717">「개인정보 보호법」 제30조</a>에 따라
          정보주체에게 개인정보의 처리와 보호에 관한 절차 및 기준을
          안내하고, 이와 관련한 고충을 신속하고 원활하게 처리할 수
          있도록 하기 위하여 다음과 같이 개인정보 처리방침을
          수립·공개합니다.
        </p>
      </div>

      <div
        role="navigation"
        aria-label="목차"
        className="mb-12 rounded-lg border border-gray-200 bg-gray-50 p-5"
      >
        <h2 className="mb-3 text-base font-semibold">목차</h2>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-gray-700">
          <li>
            <a href="#s1" className="hover:underline">
              개인정보의 처리 목적
            </a>
          </li>
          <li>
            <a href="#s2" className="hover:underline">
              처리하는 개인정보의 항목
            </a>
          </li>
          <li>
            <a href="#s3" className="hover:underline">
              개인정보의 처리 및 보유 기간
            </a>
          </li>
          <li>
            <a href="#s4" className="hover:underline">
              개인정보의 파기 절차 및 방법
            </a>
          </li>
          <li>
            <a href="#s5" className="hover:underline">
              개인정보 처리업무의 위탁
            </a>
          </li>
          <li>
            <a href="#s6" className="hover:underline">
              정보주체의 권리·의무 및 행사방법
            </a>
          </li>
          <li>
            <a href="#s7" className="hover:underline">
              개인정보의 안전성 확보 조치
            </a>
          </li>
          <li>
            <a href="#s8" className="hover:underline">
              쿠키 운영 및 거부 방법
            </a>
          </li>
          <li>
            <a href="#s9" className="hover:underline">
              개인정보 보호책임자
            </a>
          </li>
          <li>
            <a href="#s10" className="hover:underline">
              권익침해 구제방법
            </a>
          </li>
          <li>
            <a href="#s11" className="hover:underline">
              처리방침의 변경
            </a>
          </li>
        </ol>
      </div>

      <div id="s1" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          1. 개인정보의 처리 목적
        </h2>
        <p className="mb-3 leading-relaxed">
          {SERVICE_NAME}는 다음의 목적을 위하여 개인정보를 처리합니다.
          처리하고 있는 개인정보는 다음의 목적 이외의 용도로는
          이용되지 않으며, 이용 목적이 변경되는 경우에는 「개인정보
          보호법」 제18조에 따라 별도의 동의를 받는 등 필요한 조치를
          이행할 예정입니다.
        </p>
        <ol className="list-decimal space-y-2 pl-6 leading-relaxed">
          <li>
            <strong>회원 가입 및 관리</strong>
            <br />
            회원 가입 의사 확인, 본인 식별·인증, 회원자격 유지·관리,
            서비스 부정이용 방지 목적으로 개인정보를 처리합니다.
          </li>
          <li>
            <strong>서비스 제공</strong>
            <br />
            {SERVICE_NAME}의 기능 제공 및 서비스 운영을 위하여
            개인정보를 처리합니다.
          </li>
          <li>
            <strong>고충 처리</strong>
            <br />
            정보주체의 문의사항 확인 및 사실조사를 위한 연락·통지,
            처리결과 통보 목적으로 개인정보를 처리합니다.
          </li>
        </ol>
      </div>

      <div id="s2" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          2. 처리하는 개인정보의 항목
        </h2>
        <div className="mb-4">
          <h3 className="mb-2 font-semibold">
            가. 회원가입 및 서비스 이용 시 처리하는 항목
          </h3>
          <ul className="list-disc space-y-1 pl-6 leading-relaxed">
            <li>
              <strong>법적 근거</strong>: 「개인정보 보호법」
              제15조제1항제4호(계약 체결·이행)
            </li>
            <li>
              <strong>이메일 가입</strong> 시 이메일 주소와 비밀번호를 입력받습니다.
              비밀번호는 단방향 해시로 저장합니다. 이메일은 인증과 비밀번호 재설정에 사용합니다.
            </li>
            <li>
              <strong>카카오 로그인</strong> 시 카카오 사용자 식별자와 이용자가 제공에 동의한
              이메일 주소 및 프로필 정보를 처리합니다.
            </li>
            <li>
              <strong>북마크 관리</strong>를 위해 사용자 ID, 폴더 이름, 링크 주소와 제목,
              설명, 썸네일 주소, 생성 시각을 저장합니다. 미리보기를 만들 때 서버가
              입력한 주소로 요청을 보내므로 인증 정보가 담긴 링크는 입력하지 마세요.
            </li>
            <li>
              <strong>문의 처리</strong>를 위해 발신 이메일 주소와 문의 내용을 확인합니다.
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-2 font-semibold">
            나. 서비스 이용 과정에서 자동 수집되는 항목
          </h3>
          <p className="leading-relaxed">
            IP 주소, 쿠키, 서비스 이용 기록, 접속 로그, 브라우저 정보,
            기기 정보
          </p>
        </div>
      </div>

      <div id="s3" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          3. 개인정보의 처리 및 보유 기간
        </h2>
        <p className="mb-4 leading-relaxed">
          {SERVICE_NAME}는 법령에 따른 개인정보 보유·이용기간 또는
          정보주체로부터 개인정보를 수집 시에 동의받은 개인정보
          보유·이용기간 내에서 개인정보를 처리·보유합니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-200 px-3 py-2 text-left">
                  처리 목적
                </th>
                <th className="border border-gray-200 px-3 py-2 text-left">
                  보유 기간
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-200 px-3 py-2">
                  회원 가입 및 관리
                </td>
                <td className="border border-gray-200 px-3 py-2">회원 탈퇴 시까지</td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-3 py-2">문의 대응</td>
                <td className="border border-gray-200 px-3 py-2">문의 처리 완료 시까지</td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-3 py-2">북마크 관리</td>
                <td className="border border-gray-200 px-3 py-2">
                  이용자가 삭제하거나 회원에서 탈퇴할 때까지
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
          다만, 관계 법령 위반에 따른 수사·조사가 진행 중인 경우 또는
          관련 법령에 따른 보존 의무가 있는 경우에는 해당 기간 종료
          시까지 보유합니다.
        </p>
      </div>

      <div id="s4" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          4. 개인정보의 파기 절차 및 방법
        </h2>
        <p className="mb-3 leading-relaxed">
          {SERVICE_NAME}는 개인정보 보유기간의 경과, 처리목적 달성 등
          개인정보가 불필요하게 되었을 때에는 지체 없이 해당
          개인정보를 파기합니다.
        </p>
        <ul className="list-disc space-y-2 pl-6 leading-relaxed">
          <li>
            <strong>파기 절차</strong>: 이용자의 회원 탈퇴 요청 또는
            보유기간 만료 시 즉시 파기
          </li>
          <li>
            <strong>파기 방법</strong>: 전자적 파일은 복구 및 재생이
            불가능한 방법으로 영구 삭제
          </li>
        </ul>
      </div>

      <div id="s5" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          5. 개인정보 처리업무의 위탁
        </h2>
        <p className="mb-4 leading-relaxed">
          {SERVICE_NAME}는 원활한 서비스 운영을 위해 다음과 같이
          개인정보 처리업무를 위탁하고 있습니다.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="border border-gray-200 px-3 py-2 text-left">
                  수탁업체
                </th>
                <th className="border border-gray-200 px-3 py-2 text-left">
                  위탁 업무
                </th>
                <th className="border border-gray-200 px-3 py-2 text-left">
                  보유·이용 기간
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-200 px-3 py-2">Supabase Inc.</td>
                <td className="border border-gray-200 px-3 py-2">
                  회원 인증, 인증 메일 발송, 계정 및 북마크 데이터 저장
                </td>
                <td className="border border-gray-200 px-3 py-2">
                  회원 탈퇴 또는 위탁계약 종료 시까지
                </td>
              </tr>
              <tr>
                <td className="border border-gray-200 px-3 py-2">Vercel Inc.</td>
                <td className="border border-gray-200 px-3 py-2">
                  웹 서비스 호스팅 및 배포
                </td>
                <td className="border border-gray-200 px-3 py-2">
                  위탁계약 종료 시까지
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-gray-600 leading-relaxed">
          {SERVICE_NAME}는 「개인정보 보호법」 제26조에 따라 위탁계약
          시 개인정보의 안전한 처리를 위한 기술적·관리적 보호조치,
          재위탁 제한, 관리·감독 등 책임에 관한 사항을 계약에 반영하고
          있습니다.
        </p>
      </div>

      <div id="s6" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          6. 정보주체의 권리·의무 및 행사방법
        </h2>
        <p className="mb-3 leading-relaxed">
          이용자와 법정대리인은 {SERVICE_NAME}에 대해 언제든지 다음과 같은
          개인정보 보호 관련 권리를 행사할 수 있습니다.
        </p>
        <ol className="mb-3 list-decimal space-y-1 pl-6 leading-relaxed">
          <li>개인정보 열람 요구</li>
          <li>개인정보 정정·삭제 요구</li>
          <li>개인정보 처리정지 요구</li>
          <li>개인정보 처리에 대한 동의 철회</li>
        </ol>
        <p className="leading-relaxed">
          권리 행사는{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-teal-700 underline"
          >
            {CONTACT_EMAIL}
          </a>
          로 이메일을 보내 요청할 수 있습니다. 본인이나 대리인임을 확인한 뒤 지체 없이 처리하겠습니다.
        </p>
      </div>

      <div id="s7" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          7. 개인정보의 안전성 확보 조치
        </h2>
        <ul className="list-disc space-y-2 pl-6 leading-relaxed">
          <li>
            <strong>기술적 조치</strong>: 접근 권한 관리, 비밀번호
            단방향 암호화 저장, HTTPS 통신 암호화, Row Level
            Security(RLS) 적용
          </li>
          <li>
            <strong>관리적 조치</strong>: 개인정보 취급 담당자 최소화,
            정기적인 자체 점검
          </li>
        </ul>
      </div>

      <div id="s8" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          8. 개인정보 자동 수집 장치(쿠키)의 설치·운영 및 거부
        </h2>
        <p className="mb-3 leading-relaxed">
          {SERVICE_NAME}는 로그인 상태를 유지하기 위해 쿠키를 사용합니다. 브라우저의 로컬 저장소에는 계정별 링크와 폴더 정보가 남아 있을 수 있습니다. 공용 기기에서는 로그아웃 후 사이트 데이터를 삭제해 주세요.
        </p>
        <ul className="list-disc space-y-2 pl-6 leading-relaxed">
          <li>
            <strong>사용 목적</strong>: 로그인 세션 유지
          </li>
          <li>
            <strong>거부 방법</strong>: 웹브라우저 설정 &gt; 개인정보
            보호 및 보안 메뉴에서 쿠키 저장을 거부할 수 있습니다.
            다만, 쿠키 저장을 거부할 경우 로그인이 필요한 일부 서비스
            이용에 어려움이 있을 수 있습니다.
          </li>
        </ul>
      </div>

      <div id="s9" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          9. 개인정보 보호책임자
        </h2>
        <p className="mb-3 leading-relaxed">
          {SERVICE_NAME}는 개인정보 처리에 관한 업무를 총괄하여
          책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및
          피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를
          지정하고 있습니다.
        </p>
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 leading-relaxed">
          <p>
            <strong>개인정보 보호책임자</strong>: {OPERATOR_NAME}
          </p>
          <p>
            <strong>연락처</strong>:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-teal-700 underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>

      <div id="s10" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          10. 권익침해 구제방법
        </h2>
        <p className="mb-3 leading-relaxed">
          정보주체는 개인정보 침해로 인한 구제를 받기 위하여 아래
          기관에 분쟁 해결이나 상담 등을 신청할 수 있습니다.
        </p>
        <ul className="list-disc space-y-1 pl-6 leading-relaxed">
          <li>
            개인정보분쟁조정위원회: (국번없이) 1833-6972 (
            <a
              href="https://www.kopico.go.kr"
              target="_blank"
              rel="noreferrer noopener"
              className="text-teal-700 underline"
            >
              www.kopico.go.kr
            </a>
            )
          </li>
          <li>
            개인정보침해신고센터: (국번없이) 118 (
            <a
              href="https://privacy.kisa.or.kr"
              target="_blank"
              rel="noreferrer noopener"
              className="text-teal-700 underline"
            >
              privacy.kisa.or.kr
            </a>
            )
          </li>
          <li>
            대검찰청: (국번없이) 1301 (
            <a
              href="https://www.spo.go.kr"
              target="_blank"
              rel="noreferrer noopener"
              className="text-teal-700 underline"
            >
              www.spo.go.kr
            </a>
            )
          </li>
          <li>
            경찰청: (국번없이) 182 (
            <a
              href="https://ecrm.cyber.go.kr"
              target="_blank"
              rel="noreferrer noopener"
              className="text-teal-700 underline"
            >
              ecrm.cyber.go.kr
            </a>
            )
          </li>
        </ul>
      </div>

      <div id="s11" className="mb-10 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">
          11. 개인정보 처리방침의 변경
        </h2>
        <p className="leading-relaxed">
          이 개인정보 처리방침은 {EFFECTIVE_DATE}부터 적용됩니다.
          법령, 정책 또는 보안기술 변경에 따라 내용이 추가·삭제 및
          수정될 경우 변경 사항을 시행일 7일 전부터 이 페이지에서 고지합니다.
        </p>
      </div>

      <footer className="mt-16 border-t pt-6 text-sm text-gray-500">
        <p>시행일: {EFFECTIVE_DATE}</p>
      </footer>
    </main>
  );
}
