// Nguồn của các mốc bổ sung ngày 24/12/2026 (bác sĩ đã duyệt câu chữ).
const s=(title,url)=>({title,url});
export const diseaseSources={
 dxIcp:s('RCOG · Intrahepatic cholestasis of pregnancy (GTG 43, 2022)','https://pubmed.ncbi.nlm.nih.gov/35942656/'),
 dxThyroid:s('Hiệp hội Tuyến giáp Hoa Kỳ (ATA) · Suy giáp trong thai kỳ','https://www.thyroid.org/wp-content/uploads/patients/brochures/hypothyroidism_pregnancy_brochure.pdf'),
 dxUti:s('HSE Ireland · Asymptomatic bacteriuria in pregnancy','https://hse.ie/eng/services/list/2/gp/antibiotic-prescribing/conditions-and-treatments/pregnancy-infections/asymptomatic-bacteriuria-in-pregnancy'),
 dxPprom:s('NHS England (Greater Manchester) · PPROM under 37 weeks','https://www.england.nhs.uk/north-west/wp-content/uploads/sites/48/2023/03/GMEC-PPROM-under-37-weeks-FINAL-V3-February-2023.pdf'),
 dxPlatelet:s('SOAP · Đồng thuận 2021 về gây tê khi giảm tiểu cầu','https://www.soap.org/assets/COE/SOAP%20Consensus%20Statement%20Thrombocytopenia%202021.pdf'),
 dxHbv:s('Sở Y tế bang Washington · Viêm gan B và thai kỳ (tiếng Việt)','https://doh.wa.gov/sites/default/files/2025-06/150-311-PerinatalHBVPatientBrochure-Vietnamese.pdf'),
 dxHbvMoh:s('Bộ Y tế · Hướng dẫn chẩn đoán, điều trị viêm gan vi rút B, QĐ 1740/QĐ-BYT (2026)','https://kcb.vn/upload/2005611/20260617/BYT__QD_ban_hanh_HDCDT_viem_gan_vi_rut_B_-_final_2_signed_8c1b5.pdf'),
 dxPmtctMoh:s('Bộ Y tế · Hướng dẫn kỹ thuật dự phòng lây truyền HIV, viêm gan B, giang mai từ mẹ sang con, QĐ 678/QĐ-BYT (2025)','https://luatvietnam.vn/y-te/quyet-dinh-678-qd-byt-2025-huong-dan-ky-thuat-du-phong-lay-truyen-hiv-viem-gan-b-giang-mai-tu-me-sang-con-428837-d1.html'),
 dxVaricella:s('HSE Ireland · Varicella in pregnancy (2023)','https://www.hse.ie/eng/about/who/acute-hospitals-division/woman-infants/clinical-guidelines/varicella-in-pregnancy-2023-guideline.pdf'),
 dxGdm:s('PMC · Kiểm tra đường huyết sau sinh (dẫn khuyến cáo ADA)','https://pmc.ncbi.nlm.nih.gov/articles/PMC7206508'),
 dxHypo:s('CDC · Xử trí hạ đường huyết','https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html'),
 dxIron:s('NHS Scotland · Thiếu máu thiếu sắt trong thai kỳ và sau sinh','https://www.rightdecisions.scot.nhs.uk/maternity-gynaecology-guidelines/maternity/antenatal-general/prevention-and-management-of-iron-deficiency-anaemia-in-pregnancy-and-the-puerperium-1195/'),
 dxPreterm:s('NICE · Preterm labour and birth (NG25)','https://www.nice.org.uk/guidance/ng25'),
 dxHivInfant:s('Vinmec · Chẩn đoán sớm nhiễm HIV ở trẻ dưới 18 tháng','https://www.vinmec.com/vie/bai-viet/chan-doan-som-nhiem-hiv-o-tre-duoi-18-thang-tuoi-vi'),
 dxLaxative:s("NHS Specialist Pharmacy Service · Thuốc nhuận tràng khi cho bú","https://www.sps.nhs.uk/articles/using-laxatives-during-breastfeeding/"),
 dxPelvic:s("NHS Bradford · Bàng quang và sàn chậu sau sinh","https://fyi.bradford.gov.uk/pelvic-health-hub/content/bladder-bowel-and-vaginal/"),
 dxPostBp:s("PMC · Theo dõi huyết áp sau sinh (dẫn khuyến cáo ACOG)","https://pmc.ncbi.nlm.nih.gov/articles/PMC10407242/"),
 dxBottle:s("CDC · Vệ sinh dụng cụ cho bé ăn","https://www.cdc.gov/hygiene/about/clean-sanitize-store-infant-feeding-items.html"),
 dxCord:s("WHO · Thời điểm kẹp rốn","https://www.who.int/tools/elena/interventions/cord-clamping"),
 dxTrauma:s("AAFP · Trauma in Pregnancy","https://www.aafp.org/pubs/afp/issues/2014/1115/p717.html"),
 dxQuickStart:s("FSRH · Quick Starting Contraception (2017)","https://fsrh.org/Common/Uploaded%20files/documents/1fsrh-guideline-quick-starting-contraception-april-2017.pdf"),
 dxAntiD:s("NHS Highland · Anti-D trong thai kỳ","https://www.rightdecisions.scot.nhs.uk/tam-treatments-and-medicines-nhs-highland/adult-therapeutic-guidelines/transfusion/anti-d-prophylaxis-and-administration-during-pregnancy-and-postnatally-guidelines/"),
 dxOgtt:s("Bệnh viện Nội tiết Trung ương · Đái tháo đường thai kỳ","https://benhviennoitiet.vn/wp-content/uploads/2025/01/2.10.-Dai-thao-duong-thai-ky_ThS.BS_.-Pham-Quang-Dat.pdf")
};
export const diseaseRefs={
 'u-mat-thai-ky':['dxIcp'],'tuyen-giap-thai-ky':['dxThyroid'],'nhiem-khuan-tiet-nieu-thai-ky':['dxUti'],'vo-oi-non-pprom':['dxPprom'],
 'giam-tieu-cau-thai-ky':['dxPlatelet'],'viem-gan-b-thai-ky':['dxHbvMoh','dxPmtctMoh','dxHbv'],'thuy-dau-thai-ky':['dxVaricella'],'dai-thao-duong':['dxGdm','dxHypo'],
 'thieu-mau':['dxIron'],'sinh-non':['dxPreterm'],'hiv-thai-ky':['dxPmtctMoh','dxHivInfant'],
 'tao-bon-tri-sau-sinh':['dxLaxative'],
 'bi-tieu-sau-sinh':['dxPelvic'],
 'dau-dau-tang-huyet-ap-sau-sinh':['dxPostBp'],
 'bu-binh-dap-ung':['dxBottle'],
 'ke-hoach-sinh-va-gio-dau-sau-sinh':['dxCord'],
 'di-o-to-thai-ky':['dxTrauma'],
 'tranh-thai-khan-cap':['dxQuickStart'],
 'choc-oi':['dxAntiD'],
 'nghiem-phap-duong-huyet':['dxOgtt']
};
