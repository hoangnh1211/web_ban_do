/* eslint-disable react/prop-types */
import React from 'react';

// Chú giải bản đồ, theo file ChuGiai.docx khách gửi (16/12/2026). Thay cho ảnh image/Chugiai2.png.
const HoChua = ({ color }) => (
    <svg width="24" height="15" viewBox="0 0 24 15"><path d="M1 1h22L12 14z" fill={color} stroke="#333" strokeWidth="0.6" /></svg>
);
const DapDang = ({ color }) => (
    <svg width="18" height="18" viewBox="0 0 18 18"><path d="M0 0l9 9 9-9v18H0z" fill={color} /></svg>
);
const Duong = ({ color, dash }) => (
    <svg width="36" height="4" viewBox="0 0 36 4"><path d="M0 2h36" stroke={color} strokeWidth="2" strokeDasharray={dash ? '6 4' : undefined} /></svg>
);
const Anh = ({ name }) => <img src={`image/chugiai/${name}.png`} alt="" width={20} height={20} style={{ display: 'block' }} />;

const NHOM_CHU_GIAI = [
    {
        title: 'Công trình hiện trạng, nâng cấp',
        items: [
            { icon: <HoChua color="#ED1C24" />, label: 'Hồ chứa hiện trạng, nâng cấp' },
            { icon: <DapDang color="#FF0000" />, label: 'Đập dâng hiện trạng, nâng cấp' },
            { icon: <Anh name="cong-hien-trang" />, label: 'Cống hiện trạng, nâng cấp' },
            { icon: <Anh name="tram-bom-hien-trang" />, label: 'Trạm bơm hiện trạng, nâng cấp' },
            { icon: <Anh name="ho-thuy-dien" />, label: 'Hồ thủy điện' },
            { icon: <Duong color="#EE0000" />, label: 'Kênh hiện trạng' },
        ],
    },
    {
        // Trong docx, 4 dòng đầu của cột này ghi "hiện trạng, nâng cấp" (chép nhầm từ cột trái) → ghi "dự kiến" theo tiêu đề cột
        title: 'Công trình dự kiến',
        items: [
            { icon: <HoChua color="#ED13D3" />, label: 'Hồ chứa dự kiến' },
            { icon: <DapDang color="#E600A9" />, label: 'Đập dâng dự kiến' },
            { icon: <Anh name="cong-du-kien" />, label: 'Cống dự kiến' },
            { icon: <Anh name="tram-bom-du-kien" />, label: 'Trạm bơm dự kiến' },
            { icon: <Duong color="#EE0000" dash />, label: 'Kênh trục dự kiến' },
            { icon: <Duong color="#0D2CAF" dash />, label: 'Kênh trục nạo vét' },
        ],
    },
];

export default function ChuGiai() {
    return (
        <div style={{ padding: '10px 12px 12px', color: '#111827', fontSize: 11, lineHeight: 1.25 }}>
            <div style={{ textAlign: 'center', fontSize: 15, fontWeight: 700, color: '#1F3864', marginBottom: 8 }}>CHÚ GIẢI</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', columnGap: 10 }}>
                {NHOM_CHU_GIAI.map(({ title, items }) => (
                    <div key={title}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: '#1F3864', minHeight: 30, marginBottom: 4 }}>{title}</div>
                        {items.map(({ icon, label }) => (
                            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 30 }}>
                                <span style={{ flex: '0 0 36px', display: 'flex', justifyContent: 'center' }}>{icon}</span>
                                <span style={{ fontWeight: 600 }}>{label}</span>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
