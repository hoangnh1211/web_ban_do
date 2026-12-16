/* eslint-disable no-undef */
import XYZ from 'ol/source/XYZ';
import TileLayer from 'ol/layer/Tile';
import TileWMS from 'ol/source/TileWMS';
import VectorSource from 'ol/source/Vector';
import VectorLayer from 'ol/layer/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import { Style, Fill, Stroke, Text } from 'ol/style';
export const urlConfig = process.env.REACT_APP_SERVER_MAP_CACHE;
export const format = 'image/png';
export const tileSize = 512;
export const bungHoDuKien = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:bungho_dk1',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    }),
    visible: true,
});

export const heThongThuyLoiNangCap = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:NangCap_HTTL_V1',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    }),
    visible: false,
});

export const tuyenChuyenNuoc = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:TuyenChuyenNuoc',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    }),
    visible: false,
});

export const congTrinhNangCap = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:Nangcap_ToanQuoc_V4',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    }),
    visible: false,
});

export const congTrinhQuyHoach = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:xaymoi_toanquoc_V5',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    }),
    visible: true,
});

export const bungHoChua = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:BungHo_V1',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    })
});

export const thuyDien = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:thuydien',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    }),
    visible: false,
});

export const deBien = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:debien',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    })
});

export const deSong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:desong_ht',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    })
});

export const tramBom = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:trambom',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    }),
    visible: true,
});

export const cong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:cong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        }
    }),
    visible: true,
});

export const dapHoChuaLon = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:hodap_qhqg',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: true,
});

export const congtrinh_ht_toanQuoc = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:congtrinh_ht_toanQuoc',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: true,
});

export const heThongThuyLoi = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:httl_vietnam_v1',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
});

export const naoVetHeThongThayThe = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:ht_kenhtruc_naovet_dbscl',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
});

const nendiahinh = new TileLayer({
    source: new XYZ({
        url: 'http://map.vbeta.net/gvWMS.ashx?t=_dem&x={x}&y={y}&z={z}'
    }),
    visible: false,
});

const googlemap = new TileLayer({
    source: new XYZ({
        url: 'http://mt1.google.com/vt/lyrs=r&hl=en&x={x}&y={y}&z={z}'
    }),
    visible: false,
});

const googlesatellite = new TileLayer({
    source: new XYZ({
        url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
    }),
    visible: false,
});

const googleterriar = new TileLayer({
    source: new XYZ({
        url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
    }),
    visible: true,
});

const bandohanhchinh_vnsdi = new TileLayer({
    source: new XYZ({
        url: `https://quyhoachthuyloi.vn/vnsdi-proxy/{z}/{y}/{x}?token=${process.env.REACT_APP_VNSDI_TOKEN}`
    }),
    visible: false,
});

// Lớp nền VNSDI từ cổng kịch bản BĐKH (thứ tự URL là z/y/x)
const nen_kichban_bdkh = new TileLayer({
    source: new XYZ({
        url: 'https://kichbanbdkhvn.mae.gov.vn/api/vnsdi-tile/{z}/{y}/{x}'
    }),
    visible: false,
});

// Esri World Topo Map (thứ tự URL là z/y/x)
const esri_world_topo = new TileLayer({
    source: new XYZ({
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
    }),
    visible: false,
});

// export const danhMucQuyHoach = new TileLayer({
//     source: new TileWMS({
//         ratio: 1,tileSize: 256,serverType: 'geoserver',tilePixelRatio: 1,
//         url: urlConfig,
//         params: {
//             'FORMAT': format,'TILED': true,
//             'VERSION': '1.1.1',
//             "STYLES": '',
//             "LAYERS": 'QuyHoachTL:DanhMucQuyHoach',
//             "exceptions": 'application/vnd.ogc.se_inimage',
//         },
//     }),
//     visible: false,
// })

// Tạo các đối tượng style dựa trên các quy tắc từ XML
export const combinedStyle = function (feature, resolution) {
    let style;
    let width = null;
    if (resolution <= 0.004) {
        style = new Style({
            fill: new Fill({
                color: 'transparent',
                opacity: 0, // Độ trong suốt
            }),
            stroke: new Stroke({
                color: '#ff0000',
                width: width ? width : 0.5,
                lineJoin: 'bevel',
            }),
        });
    }
    else if (resolution > 0.004 && resolution <= 0.01) {
        style = new Style({
            fill: new Fill({
                color: 'transparent',
                opacity: 0, // Độ trong suốt
            }),
            stroke: new Stroke({
                color: '#ff0000',
                width: width ? width : 0.3,
                lineJoin: 'bevel',
            }),
        });
    }
    else {
        style = new Style({
            fill: new Fill({
                color: 'transparent',
                opacity: 0, // Độ trong suốt
            }),
            stroke: new Stroke({
                color: '#ff0000',
                width: width ? width : 0.15,
                lineJoin: 'bevel',
            }),
        });
    }

    // Quy tắc 4: Nhãn văn bản
    const text = new Text({
        font: '15px Arial',
        text: feature.get('luuvuc'), // Thuộc tính được sử dụng cho nhãn
        fill: new Fill({ color: '#2f2b9f' }),
        stroke: new Stroke({ color: '#808080', width: 0.5 }),
        offsetX: 0,
        offsetY: 0.5,
        backgroundFill: new Fill({ color: '#ffffff' }), // Màu nền
        backgroundStroke: new Stroke({ color: '#808080', width: 0.5 }),
    });

    style.setText(text);

    return style;
};

export const danhMucQuyHoach = new VectorLayer({

    source: new VectorSource({
        // url: 'http://103.184.112.209:8080/geoserver/QuyHoachTL/ows?service=WFS&version=1.0.0&request=GetFeature&typeName=QuyHoachTL%3ADanhMucQuyHoach&maxFeatures=50&outputFormat=application%2Fjson',
        url: 'https://bando.quyhoachthuyloi.vn/geoserver/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=QuyHoachTL%3ADanhMucQuyHoach&maxFeatures=50&outputFormat=application%2Fjson',
        format: new GeoJSON(),
    }),
    style: combinedStyle,
})

const heSotuoitiieu = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:HeSoTuoiTieu',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const CTQH_SongBa_V2 = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:XayMoi_SongBa_V3',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const CTNC_SongBa_1 = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:NangCap_SongBa_V3',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const naovettructieu_songba_v1 = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:naovettructieu_songba_v1',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const longho_dk_songba = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:longho_dk_songba',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const BoVung_SongBa_V2 = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:BoVung_SongBa_V2',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const BoVung_SongBa_V1 = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:BoVung_SongBa_V1',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const PhanVungTuoi_SongBa = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:PhanVungTuoi_SongBa',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const tuyenchuyennuoc_SongBa = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:tuyenchuyennuoc_SongBa',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const CTQH_songhuong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:XayMoi_SongHuong_V3',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const CTNC_songhuong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:NangCap_SongHuong_V3',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const TuyenChuyenNuoc_songhuong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:TuyenChuyenNuoc_songhuong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const phanvungtuoi_songhuong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:phanvungtuoi_songhuong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const BoVung_SongHuong_1 = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:BoVung_SongHuong_1',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const BoVung_SongHuong_2 = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:BoVung_SongHuong_2',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const DiaPhan_Tinh_2025 = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:DiaPhan_Tinh_2025',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: true,
})

const RanhGioiTinh_2025 = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:RanhGioiTinh_2025',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: true,
})

const sudungdat_vn = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'QuyHoachTL:sudungdat_vn',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const ctht_songba = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:hientrang_SongBa_V3',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const ctht_songhuong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:hientrang_SongHuong_V3',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const ctht_songhong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongHong:HienTrang_SongHong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const Kenh_songHuong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:Kenh_songHuong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const Kenh_songba = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongBa:Kenh_songba',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const CTQH_SongHong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongHong:XayMoi_SongHong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const CTNC_SongHong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongHong:NangCap_SongHong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const Kenh_SongHong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongHong:Kenh_songHong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

// const PhanKhuThuyLoi_SongHong = new TileLayer({
//     source: new TileWMS({
//         ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
//         url: urlConfig,
//         params: {
//             'FORMAT': format, 'TILED': true,
//             'VERSION': '1.1.1',
//             "STYLES": '',
//             "LAYERS": 'SongHong:PhanKhuThuyLoi',
//             "exceptions": 'application/vnd.ogc.se_inimage',
//         },
//     }),
//     visible: false,
// })

const PhanVungThuyLoi_SongHong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongHong:PhanVungThuyLoi',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const BoVung_SongHong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'SongHong:BoVung1',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const CTQH_SongCuuLong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'cuulong:xaymoi_cuulong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const CTNC_SongCuuLong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'cuulong:nangcap_cuulong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const NaoVet_SongCuuLong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'cuulong:Kenh_DK_NaoVet',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const DeSong_SongCuuLong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'cuulong:De_song',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const DeBien_SongCuuLong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'cuulong:DeBien_DK',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const BoVung_SongCuuLong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'cuulong:BoVung_SCL',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

const ctht_cuulong = new TileLayer({
    source: new TileWMS({
        ratio: 1, tileSize: tileSize, serverType: 'geoserver', tilePixelRatio: 1,
        url: urlConfig,
        params: {
            'FORMAT': format, 'TILED': true,
            'VERSION': '1.1.1',
            "STYLES": '',
            "LAYERS": 'cuulong:HienTrang_CuuLong',
            "exceptions": 'application/vnd.ogc.se_inimage',
        },
    }),
    visible: false,
})

export const ListLayer = [
    {
        id: 'nendiahinh',
        layer: nendiahinh
    },
    {
        id: 'googlemap',
        layer: googlemap
    },
    {
        id: 'googlesatellite',
        layer: googlesatellite
    },
    {
        id: 'googleterriar',
        layer: googleterriar
    },
    {
        id: 'bandohanhchinh_vnsdi',
        layer: bandohanhchinh_vnsdi
    },
    {
        id: 'nen_kichban_bdkh',
        layer: nen_kichban_bdkh
    },
    {
        id: 'esri_world_topo',
        layer: esri_world_topo
    },
    {
        id: 'sudungdat_vn',
        layer: sudungdat_vn,
    },
    {
        id: 'RanhGioiTinh_2025',
        layer: RanhGioiTinh_2025,
    },
    // {
    //     id: 'heThongThuyLoi',
    //     layer: heThongThuyLoi,
    // },
    {
        id: 'heThongThuyLoiNangCap',
        layer: heThongThuyLoiNangCap,
    },
    {
        id: 'PhanVungTuoi_SongBa',
        layer: PhanVungTuoi_SongBa,
    },
    {
        id: 'phanvungtuoi_songhuong',
        layer: phanvungtuoi_songhuong,
    },
    // {
    //     id: 'BoVung_SongBa_V2',
    //     layer: BoVung_SongBa_V2,
    // },
    {
        id: 'BoVung_SongBa_V1',
        layer: BoVung_SongBa_V1,
    },
    // {
    //     id: 'BoVung_SongHuong_2',
    //     layer: BoVung_SongHuong_2,
    // },
    {
        id: 'BoVung_SongHuong_1',
        layer: BoVung_SongHuong_1,
    },
    {
        id: 'BoVung_SongHong',
        layer: BoVung_SongHong,
    },
    {
        id: 'BoVung_SongCuuLong',
        layer: BoVung_SongCuuLong,
    },
    {
        id: 'heSotuoitiieu',
        layer: heSotuoitiieu,
    },
    {
        id: 'congtrinh_ht_toanQuoc',
        layer: congtrinh_ht_toanQuoc,
    },
    // {
    //     id: 'dapHoChuaLon',
    //     layer: dapHoChuaLon,
    // },
    // {
    //     id: 'cong',
    //     layer: cong,
    // },
    // {
    //     id: 'tramBom',
    //     layer: tramBom,
    // },
    // {
    //     id: 'thuyDien',
    //     layer: thuyDien,
    // },
    {
        id: 'danhgiaquyhoach',
        layer: danhMucQuyHoach,
    },
    {
        id: 'bungHoDuKien',
        layer: bungHoDuKien,
    },
    {
        id: 'longho_dk_songba',
        layer: longho_dk_songba,
    },
    // {
    //     id: 'songsuoi_vung',
    //     layer: new TileLayer({
    //         source: new TileWMS({
    //             ratio: 1,tileSize: 256,serverType: 'geoserver',tilePixelRatio: 1,
    //             url: urlConfig,
    //             params: {
    //                 'FORMAT': format,'TILED': true,
    //                 'VERSION': '1.1.1',
    //                 "STYLES": '',
    //                 "LAYERS": 'QuyHoachTL:SongSuoi_polygon',
    //                 "exceptions": 'application/vnd.ogc.se_inimage',
    //             },
    //         }),
    //         visible: false,
    //     }),
    // },
    // {
    //     id: 'songsuoi_duong',
    //     layer: new TileLayer({
    //         source: new TileWMS({
    //             ratio: 1,tileSize: 256,serverType: 'geoserver',tilePixelRatio: 1,
    //             url: urlConfig,
    //             params: {
    //                 'FORMAT': format,'TILED': true,
    //                 'VERSION': '1.1.1',
    //                 "STYLES": '',
    //                 "LAYERS": 'QuyHoachTL:SongSuoi_line',
    //                 "exceptions": 'application/vnd.ogc.se_inimage',
    //             },
    //         }),
    //         visible: false,
    //     }),
    // },
    {
        id: 'naoVetHeThongThayThe',
        layer: naoVetHeThongThayThe,
    },
    {
        id: 'NaoVet_SongCuuLong',
        layer: NaoVet_SongCuuLong,
    },
    {
        id: 'DeSong_SongCuuLong',
        layer: DeSong_SongCuuLong,
    },
    {
        id: 'DeBien_SongCuuLong',
        layer: DeBien_SongCuuLong,
    },
    {
        id: 'tuyenChuyenNuoc',
        layer: tuyenChuyenNuoc,
    },
    {
        id: 'naovettructieu_songba_v1',
        layer: naovettructieu_songba_v1,
    },
    {
        id: 'tuyenchuyennuoc_SongBa',
        layer: tuyenchuyennuoc_SongBa,
    },
    {
        id: 'TuyenChuyenNuoc_songhuong',
        layer: TuyenChuyenNuoc_songhuong,
    },
    {
        id: 'Kenh_songba',
        layer: Kenh_songba,
    },
    {
        id: 'Kenh_songHuong',
        layer: Kenh_songHuong,
    },
    {
        id: 'ctht_songba',
        layer: ctht_songba,
    },
    {
        id: 'ctht_songhuong',
        layer: ctht_songhuong,
    },
    {
        id: 'ctht_songhong',
        layer: ctht_songhong,
    },
    {
        id: 'ctht_cuulong',
        layer: ctht_cuulong,
    },
    {
        id: 'PhanVungThuyLoi_SongHong',
        layer: PhanVungThuyLoi_SongHong,
    },
    // {
    //     id: 'PhanKhuThuyLoi_SongHong',
    //     layer: PhanKhuThuyLoi_SongHong,
    // },

    {
        id: 'Kenh_SongHong',
        layer: Kenh_SongHong,
    },
    {
        id: 'congTrinhNangCap',
        layer: congTrinhNangCap,
    },
    {
        id: 'CTNC_SongBa_1',
        layer: CTNC_SongBa_1,
    },
    {
        id: 'CTNC_songhuong',
        layer: CTNC_songhuong,
    },
    {
        id: 'CTNC_SongHong',
        layer: CTNC_SongHong,
    },
    {
        id: 'CTNC_SongCuuLong',
        layer: CTNC_SongCuuLong,
    },
    {
        id: 'congTrinhQuyHoach',
        layer: congTrinhQuyHoach,
    },
    {
        id: 'CTQH_SongBa_V2',
        layer: CTQH_SongBa_V2,
    },
    {
        id: 'CTQH_SongHong',
        layer: CTQH_SongHong,
    },
    {
        id: 'CTQH_SongCuuLong',
        layer: CTQH_SongCuuLong,
    },


    {
        id: 'CTQH_songhuong',
        layer: CTQH_songhuong,
    },
    {
        id: 'DiaPhan_Tinh_2025',
        layer: DiaPhan_Tinh_2025,
    },



];

export const listLayer = ListLayer.map((data) => { return data.layer })
export const countLayer = listLayer.length
export const listLayerData = [CTQH_songhuong, CTQH_SongBa_V2, CTQH_SongHong, CTQH_SongCuuLong, congTrinhQuyHoach, ctht_songhuong, ctht_songba, ctht_songhong, ctht_cuulong, CTNC_songhuong, CTNC_SongBa_1, CTNC_SongHong, CTNC_SongCuuLong, NaoVet_SongCuuLong, congTrinhNangCap, tuyenchuyennuoc_SongBa, tuyenChuyenNuoc, naovettructieu_songba_v1, danhMucQuyHoach, heThongThuyLoiNangCap
    // ,thuyDien
    // , tramBom, cong, dapHoChuaLon
    , congtrinh_ht_toanQuoc
    , heSotuoitiieu
]
// export const listLayerData = [heSotuoitiieu,danhMucQuyHoach,dapHoChuaLon, cong, tramBom, thuyDien,congTrinhQuyHoach, congTrinhNangCap, tuyenChuyenNuoc, heThongThuyLoiNangCap]