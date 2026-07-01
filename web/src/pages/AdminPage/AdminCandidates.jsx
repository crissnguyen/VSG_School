import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreHorizontal, CheckCircle, XCircle, Trash2 } from 'lucide-react';
import { candidatesApi } from '../../services/api';

export default function AdminCandidates() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    candidatesApi.getAll().then(data => { setCandidates(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    const label = newStatus === 'Approved' ? 'Đã trúng tuyển' : 'Không đạt';
    if (window.confirm(`Bạn có chắc chắn muốn chuyển trạng thái thí sinh này thành ${label}?`)) {
      const updated = await candidatesApi.updateStatus(id, newStatus);
      setCandidates(prev => prev.map(c => c.id === id ? updated : c));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa hồ sơ thí sinh này?")) {
      await candidatesApi.delete(id);
      setCandidates(prev => prev.filter(c => c.id !== id));
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Quản lý Thí sinh &amp; Hồ sơ</h2>
          <p className="text-gray-500 mt-1 font-vlg-grotesk text-sm">Theo dõi, xét duyệt hồ sơ nhập học và cấp học bổng.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Tìm kiếm hồ sơ, SBD..." 
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-vgs-red focus:ring-1 focus:ring-vgs-red text-sm"
            />
          </div>
          <button className="p-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 flex-shrink-0">
            <Filter size={18} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
                <th className="p-4 w-12 text-center">
                  <input type="checkbox" className="rounded text-vgs-red focus:ring-vgs-red" />
                </th>
                <th className="p-4">Mã hồ sơ</th>
                <th className="p-4">Họ và Tên</th>
                <th className="p-4">Nguyện vọng</th>
                <th className="p-4 text-center">Học bạ (GPA)</th>
                <th className="p-4 text-center">IELTS</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-vlg-grotesk text-sm">
              {candidates.map(candidate => (
                <tr key={candidate.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-center">
                    <input type="checkbox" className="rounded text-vgs-red focus:ring-vgs-red" />
                  </td>
                  <td className="p-4 text-gray-500 font-mono text-xs">{candidate.id}</td>
                  <td className="p-4 font-bold text-gray-900">{candidate.name}</td>
                  <td className="p-4 text-gray-600">{candidate.program}</td>
                  <td className="p-4 text-center font-medium text-gray-700">{candidate.gpa}</td>
                  <td className="p-4 text-center font-medium text-gray-700">{candidate.ielts}</td>
                  <td className="p-4">
                    {candidate.status === 'Approved' && <span className="bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-md text-xs font-bold border border-emerald-100">Đã trúng tuyển</span>}
                    {candidate.status === 'Pending' && <span className="bg-amber-50 text-amber-600 px-2.5 py-1 rounded-md text-xs font-bold border border-amber-100">Chờ xét duyệt</span>}
                    {candidate.status === 'Rejected' && <span className="bg-red-50 text-red-600 px-2.5 py-1 rounded-md text-xs font-bold border border-red-100">Không đạt</span>}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-1">
                      {candidate.status === 'Pending' && (
                        <>
                          <button onClick={() => handleUpdateStatus(candidate.id, 'Approved')} className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded transition-colors" title="Duyệt"><CheckCircle size={16} /></button>
                          <button onClick={() => handleUpdateStatus(candidate.id, 'Rejected')} className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors" title="Từ chối"><XCircle size={16} /></button>
                        </>
                      )}
                      <button onClick={() => handleDelete(candidate.id)} className="p-1.5 text-red-600 hover:text-red-900 hover:bg-red-100 rounded transition-colors" title="Xóa"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {candidates.length === 0 && (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-500">Chưa có hồ sơ thí sinh nào.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
