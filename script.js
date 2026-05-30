// 층별 탭 토글 시스템
function openFloor(floorId) {
    document.querySelectorAll('.floor-plan').forEach(plan => plan.classList.remove('active'));
    document.querySelectorAll('.menu-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(floorId).classList.add('active');
    event.currentTarget.classList.add('active');
}

let currentImgIndex = 0;
let currentImgList = [];

// 모달 열기
function showModal(num, type, desc, imgList) {
    document.getElementById('modalNum').innerText = num;
    document.getElementById('modalType').innerText = type;
    document.getElementById('modalDesc').innerText = desc || '정보 없음';
    
    currentImgList = imgList || [];
    currentImgIndex = 0;
    renderImage();
    
    document.getElementById('roomModal').style.display = 'block';
}

function renderImage() {
    const modalImg = document.getElementById('modalImg');
    if (currentImgList.length > 0) {
        modalImg.src = currentImgList[currentImgIndex];
        modalImg.style.display = 'block';
    } else {
        modalImg.style.display = 'none';
    }
}

// 사진 넘기기
function moveSlide(direction) {
    if (currentImgList.length === 0) return;
    currentImgIndex = (currentImgIndex + direction + currentImgList.length) % currentImgList.length;
    renderImage();
}

function closeModal() { document.getElementById('roomModal').style.display = 'none'; }

// 창 외부 클릭 시 닫기
window.onclick = function(event) {
    const modal = document.getElementById('roomModal');
    if (event.target == modal) closeModal();
}

const complexFloorData = {
    'dynamic-grid-3f': [
        { num: '3010', type: 'pst', r: 15, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '3011', type: 'pes', r: 16, c: 4, d: '1 Double + 2 Singles', img: ['images/pes_1.jpg', 'images/pes_2.jpg', 'images/pes_3.jpg'] }, 
        { num: '3012', type: 'pst', r: 16, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '3013', type: 'pst', r: 15, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '3009', type: 'pst', r: 14, c: 4, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, 
        { num: '3015', type: 'pst', r: 14, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '3008', type: 'pst', r: 13, c: 4, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, 
        { num: '3016', type: 'pst', r: 13, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '3007', type: 'psd', r: 12, c: 4, d: 'Double Bed', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] }, 
        { num: '3017', type: 'psd', r: 12, c: 2, d: 'Double Bed' , img: ['images/psd_1.jpg', 'images/psd_2.jpg']},
        { num: '3006', type: 'psd', r: 11, c: 4, d: 'Double Bed' , img: ['images/psd_1.jpg', 'images/psd_2.jpg']}, 
        { num: '3018', type: 'pst', r: 11, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '3005', type: 'pst', r: 8, c: 4, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},  
        { num: '3019', type: 'pst', r: 10, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '3003', type: 'pst', r: 7, c: 4, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},  
        { num: '3020', type: 'pst', r: 9, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '3002', type: 'pst', r: 6, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },  
        { num: '3021', type: 'pst', r: 8, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '3001', type: 'pst', r: 5, c: 4, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},  
        { num: '3022', type: 'pst', r: 7, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '3023', type: 'pst', r: 6, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, 
        { num: '3025', type: 'pst', r: 5, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '3026', type: 'pst', r: 4, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, 
        { num: '3027', type: 'psd', r: 3, c: 2, d: 'Double Bed' , img: ['images/psd_1.jpg', 'images/psd_2.jpg']},
        { num: '3028', type: 'pst', r: 2, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, 
        { num: '3029', type: 'pfs', r: 1, c: 2, d: '1 Double + 2 Singles' , img: ['images/pfs_1.jpg', 'images/pfs_2.jpg', 'images/pfs_3.jpg', 'images/pfs_4.jpg', 'images/pfs_5.jpg']},
        { num: '3030', type: 'pst', r: 1, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, 
        { num: '3031', type: 'pst', r: 1, c: 5, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, 
        { num: '3032', type: 'pst', r: 1, c: 6, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '3033', type: 'plt', r: 1, c: 7, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3035', type: 'plt', r: 1, c: 8, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3036', type: 'plt', r: 1, c: 9, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3037', type: 'plt', r: 1, c: 10, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3038', type: 'plt', r: 1, c: 11, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3039', type: 'plt', r: 1, c: 12, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3050', type: 'plt', r: 1, c: 13, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3051', type: 'plt', r: 1, c: 14, d: '2 Double Beds' , img: ['images/plt.jpg', 'images/plt_2.jpg']}, 
        { num: '3052', type: 'plt', r: 1, c: 15, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3053', type: 'plt', r: 1, c: 16, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3066', type: 'plt', r: 4, c: 6, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3065', type: 'plt', r: 4, c: 7, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3063', type: 'plt', r: 4, c: 8, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3062', type: 'plt', r: 4, c: 9, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3061', type: 'plt', r: 4, c: 10, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3060', type: 'plt', r: 4, c: 11, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3059', type: 'plt', r: 4, c: 12, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3058', type: 'plt', r: 4, c: 13, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3057', type: 'plt', r: 4, c: 14, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] },
        { num: '3056', type: 'plt', r: 4, c: 15, d: '2 Double Beds', img: ['images/plt.jpg', 'images/plt_2.jpg'] }, 
        { num: '3055', type: 'plt', r: 4, c: 16, d: '2 Double Beds' , img: ['images/plt.jpg', 'images/plt_2.jpg']}
    ],
    'dynamic-grid-5f': [
        { num: '5011', type: 'psd', r: 17, c: 4, d: 'Double Bed' , img: ['images/psd_1.jpg', 'images/psd_2.jpg']}, { num: '5012', type: 'pst', r: 17, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5010', type: 'pst', r: 16, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5013', type: 'pst', r: 16, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '5009', type: 'pst', r: 15, c: 4, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, { num: '5015', type: 'pst', r: 15, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5008', type: 'pst', r: 14, c: 4, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, { num: '5016', type: 'pst', r: 14, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '5007', type: 'pst', r: 13, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5017', type: 'pst', r: 13, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '5006', type: 'psd', r: 12, c: 4, d: 'Double Bed', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] }, { num: '5018', type: 'pst', r: 12, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '5005', type: 'pst', r: 9, c: 4, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, { num: '5019', type: 'pst', r: 11, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '5003', type: 'pst', r: 8, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5020', type: 'pst', r: 10, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5002', type: 'pst', r: 7, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5021', type: 'pst', r: 9, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5001', type: 'pst', r: 6, c: 4, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] }, { num: '5022', type: 'pst', r: 8, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '5023', type: 'pst', r: 7, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, { num: '5025', type: 'pst', r: 6, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5026', type: 'pst', r: 5, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, { num: '5027', type: 'pst', r: 4, c: 2, d: '2 Single Beds' , img: ['images/pst_1.jpg', 'images/pst_2.jpg']},
        { num: '5028', type: 'pst', r: 3, c: 2 , d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg']}, { num: '5029', type: 'pst', r: 2, c: 2, d: '2 Single Beds', img: ['images/pst_1.jpg', 'images/pst_2.jpg'] },
        { num: '5031', type: 'psd', r: 1, c: 4, d: 'Double Bed\n핸디캡룸', img: ['images/psd_1.jpg', 'images/psd_2.jpg'] }, { num: '5030', type: 'pds', r: 1, c: 2, d: '대표님객실' },
        { num: '5032', type: 'pbn', r: 1, c: 7, d: '\nKing Bed\n인더스트리얼\n층타입 : 단층\n욕실타입 : 샤워부스' , img: ['images/5032_1.jpg', 'images/5032_2.jpg', 'images/5032_3.jpg', 'images/5032_4.jpg']}, 
        { num: '5033', type: 'pbd', r: 1, c: 9, d: '\nPBB타입 \nKing Bed(복층에 2 Single Beds) \n 고스트캐슬\n층타입 : 복층\n욕실타입 : 샤워부스' , img: ['images/5033_1.jpg', 'images/5033_2.jpg', 'images/5033_3.jpg', 'images/5033_4.jpg', 'images/5033_5.jpg']},
        { num: '5035', type: 'pbd', r: 1, c: 11, d: '\nPBB타입\nKing Bed(복층에 2 Single Beds)\n고스트캐슬\n층타입 : 복층\n욕실타입 : 샤워부스' , img: ['images/5033_1.jpg', 'images/5033_2.jpg', 'images/5033_3.jpg', 'images/5033_4.jpg', 'images/5033_5.jpg']}, 
        { num: '5036', type: 'pbl', r: 1, c: 13, d: '\nKing Bed(복층에 침구세트)\n오리엔탈럭셔리\n층타입: 복층\n욕실타입 : 월풀' 
            , img: ['images/5036_1.jpg', 'images/5036_2.jpg', 'images/5036_3.jpg', 'images/5036_4.jpg', 'images/5036_5.jpg']
        },
        { num: '5037', type: 'pbd', r: 4, c: 13, d: '\nKing Bed(복층에 2 Single Beds)\n프렌치모던\n층타입 : 복층\n욕실타입 : 샤워부스' , img: ['images/5037_1.jpg', 'images/5037_2.jpg', 'images/5037_3.jpg', 'images/5037_4.jpg']}, 
        { num: '5038', type: 'pbd', r: 4, c: 11, d: '\nKing Bed(복층에 2 Single Beds)\n올화이트\n층타입 : 복층\n욕실타입 : 샤워부스', img: ['images/5038_1.jpg', 'images/5038_2.jpg', 'images/5038_3.jpg', 'images/5038_4.jpg'] },
        { num: '5039', type: 'pbs', r: 4, c: 9, d: '\n2 Single Beds\n네오클래식\n층타입 : 단층\n욕실타입 : 욕조' 
            , img: ['images/5039_1.jpg', 'images/5039_2.jpg', 'images/5039_3.jpg', 'images/5039_4.jpg']
        }, 
        { num: '5050', type: 'pbr', r: 4, c: 7, d: '\n2 Double Beds(복층에 침구세트)\n오리엔탈럭셔리\n층타입 : 복층\n욕실타입 : 월풀'
            , img: ['images/5050_1.jpg', 'images/5050_2.jpg', 'images/5050_3.jpg', 'images/5050_4.jpg']
         }
    ],
    'dynamic-grid-6f': [
        { num: '6010', type: 'pbn', r: 1, c: 2, d: '\nKing Bed\n사선의방\n층타입 : 단층\n욕실타입 : 샤워부스', 
            img: ['images/6010_1.jpg', 'images/6010_2.jpg', 'images/6010_3.jpg' ]}, 
        { num: '6009', type: 'pbs', r: 3, c: 2, d: '\nKing Bed(복층에 침구세트)\n올화이트\n층타입 : 복층\n욕실타입 : 샤워부스'
            , img: ['images/6009_1.jpg', 'images/6009_2.jpg', 'images/6009_3.jpg', 'images/6009_4.jpg' ]
         },
        { num: '6008', type: 'pbp', r: 5, c: 2, d: '\nKing Bed\n중후한방\n층타입 : 단층\n욕실타입 : 월풀'
            , img: ['images/6008_1.jpg', 'images/6008_2.jpg', 'images/6008_3.jpg', 'images/6008_4.jpg' ]
         }, 
        { num: '6007', type: 'pbp', r: 7, c: 2, d: '\nPBC타입\nKing Bed(복층에 침구세트)\n오리엔탈럭셔리\n층타입 : 복층\n욕실타입 : 월풀' , img: ['images/6007_1.jpg', 'images/6007_2.jpg', 'images/6007_3.jpg']},
        { num: '6006', type: 'pbp', r: 9, c: 2, d: '\nPBC타입\nKing Bed(복층에 침구세트)\n오리엔탈럭셔리\n층타입 : 복층\n욕실타입 : 월풀' , img: ['images/6006_1.jpg', 'images/6006_2.jpg', 'images/6006_3.jpg', 'images/6006_4.jpg', 'images/6006_5.jpg']},
        { num: '6001', type: 'pbs', r: 2, c: 4, d: '\nPBA타입\n2 Single Beds(복층에 침구세트)\n프렌치모던\n층타입 : 복층\n욕실타입 : 샤워부스' , img: ['images/6001_1.jpg', 'images/6001_2.jpg', 'images/6001_3.jpg', 'images/6001_4.jpg' ]}, 
        { num: '6002', type: 'pbs', r: 4, c: 4, d: '\nPBA타입\n2 Single Beds(복층에 침구세트)\n프렌치모던\n층타입 : 복층\n욕실타입 : 샤워부스', img: ['images/6001_1.jpg', 'images/6001_2.jpg', 'images/6001_3.jpg', 'images/6001_4.jpg' ]},
        { num: '6003', type: 'pbd', r: 7, c: 4, d: '\nKing Bed\n고스트캐슬\n층타입 : 단층\n욕실타입 : 욕조' 
            , img: ['images/6003_1.jpg', 'images/6003_2.jpg', 'images/6003_3.jpg' ]
        }, 
        { num: '6005', type: 'pbp', r: 9, c: 4, d: '\nKing Bed(복층에 침구세트)\n자동차객실(인더스트리얼)\n층타입 : 복층\n욕실타입 : 욕조', img: ['images/6005_1.jpg', 'images/6005_2.jpg', 'images/6005_3.jpg' ] }
    ]
};

function buildArchitectLayout() {
    for (const [gridId, rooms] of Object.entries(complexFloorData)) {
        const targetGrid = document.getElementById(gridId);
        if (!targetGrid) continue;
        
        rooms.forEach(room => {
            const card = document.createElement('div');
            card.className = `room-card ${room.type}`;
            
            // 모달창에는 데이터를 전달하여 정보가 나타나게 함
            card.onclick = () => showModal(room.num, room.type.toUpperCase(), room.d, room.img);
            
            // 5, 6층 대형 객실 클래스 추가
            if (gridId === 'dynamic-grid-5f' || gridId === 'dynamic-grid-6f') {
                const largeTypes = ['pbn', 'pbs', 'pbd', 'pbl', 'pbr', 'pbp'];
                if (largeTypes.includes(room.type)) card.classList.add('large-room');
            }
            
            card.style.gridRow = room.r;
            card.style.gridColumn = room.c;

            // 도면에는 객실 번호와 타입만 표시
            card.innerHTML = `<div class="rn">${room.num}</div><div class="rt">${room.type.toUpperCase()}</div>`;
            
            targetGrid.appendChild(card);
        });
    }
}
window.onload = buildArchitectLayout;