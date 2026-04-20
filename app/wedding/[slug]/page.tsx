"use client";

import { useParams } from "next/navigation";
import { trpc } from "@/lib/trpc";
import { format, differenceInDays } from "date-fns";
import { koKR } from "date-fns/locale";

export default function WeddingPage() {
  const params = useParams();
  const slug = params.slug as string;

  const { data: wedding, isLoading, error } = trpc.wedding.getBySlug.useQuery({
    slug,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-500">로딩 중...</div>
      </div>
    );
  }

  if (error || !wedding) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-500">청첩장을 찾을 수 없습니다.</div>
      </div>
    );
  }

  const dDay = differenceInDays(new Date(wedding.weddingDate), new Date());
  const formattedDate = format(new Date(wedding.weddingDate), "yyyy년 M월 d일 EEEE", {
    locale: koKR,
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Cover Image */}
      {wedding.coverImageUrl && (
        <div className="w-full h-96 overflow-hidden">
          <img
            src={wedding.coverImageUrl}
            alt="cover"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Title Section */}
      <div className="px-4 py-8 text-center border-b">
        <h1 className="text-2xl font-bold mb-2">
          {wedding.groomName} <span className="text-pink-500">♥</span> {wedding.brideName}
        </h1>
        <p className="text-gray-600 text-sm mb-4">결혼식에 초대합니다</p>
        <div className="text-3xl font-bold text-pink-500">
          D-{Math.max(0, dDay)}
        </div>
      </div>

      {/* Greeting */}
      {wedding.greetingText && (
        <div className="px-4 py-8 text-center border-b">
          <p className="text-gray-700 whitespace-pre-wrap">{wedding.greetingText}</p>
        </div>
      )}

      {/* Wedding Info */}
      <div className="px-4 py-8 border-b">
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-1">결혼식 날짜</p>
          <p className="text-lg font-semibold text-gray-900">{formattedDate}</p>
        </div>
        <div className="mb-6">
          <p className="text-sm text-gray-500 mb-1">예식장</p>
          <p className="text-lg font-semibold text-gray-900">{wedding.venueName}</p>
          <p className="text-sm text-gray-600">{wedding.venueAddress}</p>
          {wedding.venueHall && <p className="text-sm text-gray-600">{wedding.venueHall}</p>}
        </div>
        {(wedding.groomParents || wedding.brideParents) && (
          <div>
            <p className="text-sm text-gray-500 mb-2">부모님</p>
            {wedding.groomParents && (
              <p className="text-sm text-gray-700">신랑: {wedding.groomParents}</p>
            )}
            {wedding.brideParents && (
              <p className="text-sm text-gray-700">신부: {wedding.brideParents}</p>
            )}
          </div>
        )}
      </div>

      {/* Map Section */}
      {wedding.lat && wedding.lng && (
        <div className="px-4 py-8 border-b">
          <p className="text-sm text-gray-500 mb-4">오시는 길</p>
          <div className="flex gap-2">
            <button className="flex-1 bg-yellow-300 text-black py-3 rounded-lg font-semibold text-sm">
              카카오맵
            </button>
            <button className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold text-sm">
              네이버지도
            </button>
          </div>
        </div>
      )}

      {/* Bank Accounts */}
      {wedding.accounts && wedding.accounts.length > 0 && (
        <div className="px-4 py-8 border-b">
          <p className="text-sm text-gray-500 mb-4">축의금 계좌</p>
          {wedding.accounts.map((account) => (
            <div key={account.id} className="mb-4 pb-4 border-b last:border-b-0">
              <p className="text-xs text-gray-500 mb-1">
                {account.side === "groom" ? "신랑측" : "신부측"}
              </p>
              <p className="text-sm font-semibold text-gray-900">{account.accountHolder}</p>
              <div className="flex items-center justify-between mt-2 bg-gray-100 p-3 rounded">
                <span className="text-sm">
                  {account.bankName} {account.accountNumber}
                </span>
                <button className="text-xs text-pink-500 font-semibold">복사</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* QR Code */}
      <div className="px-4 py-8 text-center border-b">
        <p className="text-sm text-gray-500 mb-4">청첩장 QR코드</p>
        <div className="inline-block bg-gray-200 p-4 rounded">QR Code</div>
      </div>

      {/* Share Buttons */}
      <div className="px-4 py-8">
        <p className="text-sm text-gray-500 mb-4 text-center">이 청첩장을 공유하세요</p>
        <div className="flex gap-2">
          <button className="flex-1 bg-yellow-300 text-black py-3 rounded-lg font-semibold">
            카카오톡
          </button>
          <button className="flex-1 bg-blue-500 text-white py-3 rounded-lg font-semibold">
            링크 복사
          </button>
        </div>
      </div>
    </div>
  );
}
