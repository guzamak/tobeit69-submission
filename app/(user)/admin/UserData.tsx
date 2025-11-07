"use client";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Toaster from "@/components/Toaster";
import Loading from "@/components/Loading";

type Submission = {
  id: string;
  fileUrl: string;
  githubUrl: string | null;
  diversifier: string[];
  createdAt: string;
  updatedAt: string;
};

type User = {
  id: string;
  username: string;
  role: string | null;
};

type Group = {
  id: string;
  name: string;
  createdAt: string;
  users: User[];
  submission: Submission | null;
};

export default function GroupData() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGroups() {
      try {
        const res = await fetch("/api/admin/groups");
        const data = await res.json();

        if (!res.ok || !data.success) {
          const errorMessage = data.error || "ไม่สามารถโหลดข้อมูลกลุ่มได้";
          toast.error(errorMessage);
          return;
        }

        setGroups(data.data || []);
      } catch (err) {
        console.error(err);
        toast.error("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      } finally {
        setLoading(false);
      }
    }

    fetchGroups();
  }, []);

    if (loading) {
      return <Loading/>;
    }

  return (
    <div className="w-full max-w-6xl mx-auto mt-10 text-chart-4 font-kmitl-2020 py-10">
      <Toaster />
      <h1 className="text-3xl font-js-chusri mb-6">ข้อมูลกลุ่มทั้งหมด</h1>

      {!loading && (

      <div className="overflow-x-auto border border-chart-3 rounded-xl bg-chart-2">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-chart-3 text-chart-1 uppercase text-xs font-semibold">
            <tr>
              <th className="px-4 py-3">ชื่อกลุ่ม</th>
              <th className="px-4 py-3">สมาชิก</th>
              <th className="px-4 py-3">วันที่สร้าง</th>
              <th className="px-4 py-3">GitHub URL</th>
              <th className="px-4 py-3">Diversifiers</th>
              <th className="px-4 py-3">ไฟล์ที่ส่ง</th>
            </tr>
          </thead>
          <tbody>
            {groups.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-4 text-center text-chart-5">
                  ไม่มีข้อมูลกลุ่ม
                </td>
              </tr>
            ) : (
              groups.map((group) => (
                <tr
                  key={group.id}
                  className="border-t border-chart-3 hover:bg-chart-3/20 transition"
                >
                  <td className="px-4 py-3 font-medium">{group.name}</td>
                  <td className="px-4 py-3">
                    {group.users.length > 0 ? (
                      <ul className="list-disc list-inside space-y-1">
                        {group.users.map((user) => (
                          <li key={user.id}>
                            {user.username}{" "}
                            <span className="text-xs text-chart-5">
                              ({user.role || "USER"})
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {new Date(group.createdAt).toLocaleDateString("th-TH")}
                  </td>
                  <td className="px-4 py-3">
                    {group.submission?.githubUrl ? (
                      <a
                        href={group.submission.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline break-all"
                      >
                        {group.submission.githubUrl}
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {group.submission?.diversifier?.length ? (
                      <div className="flex flex-wrap gap-1">
                        {group.submission.diversifier.map((item, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-chart-3/40 text-chart-1 text-xs rounded-md border border-chart-3/50"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {group.submission?.fileUrl ? (
                      <a
                        href={group.submission.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:underline break-all"
                      >
                        ดูไฟล์
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      )}
    </div>
  );
}
