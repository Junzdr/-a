// =========================================================================
// DỮ LIỆU ĐẦY ĐỦ CÂU HỎI & ĐÁP ÁN 13 CHUYÊN ĐỀ ĐỊA LÍ 12 (GIỮ NGUYÊN GỐC)
// =========================================================================
// Cấu trúc gọn:
// mcq: [số_câu, đáp_án, đề_bài, [A, B, C, D]]
// tf:  { num, label, text, subs: {a,b,c,d}, ans: {a,b,c,d}, notes: {} }
// short: { num, text, ans, unit, explanation }
const TOPICS_DATA = [
    {
        id: 1,
        title: "Vị trí địa lí và phạm vi lãnh thổ",
        mcq: [
            [1,'C',"Phía tây nước ta tiếp giáp với những quốc gia nào sau đây?",["Lào và Thái Lan.","Campuchia và Trung Quốc.","Lào và Campuchia.","Lào và Trung Quốc."]],
            [2,'C',"Hệ tọa độ địa lí phần đất liền nước ta là",["23°20'B - 8°30'B và 102°09'Đ - 109°24'Đ.","23°23'B - 8°30'B và 102°09'Đ - 109°28'Đ.","23°23'B - 8°34'B và 102°09'Đ - 109°28'Đ.","23°23'B - 8°34'B và 102°09'Đ - 109°20'Đ."]],
            [3,'C',"Việt Nam **không** có chung đường biên giới với quốc gia nào sau đây?",["Lào.","Trung Quốc.","Mi-an-ma.","Cam-pu-chia."]],
            [4,'A',"Vùng đất Việt Nam gồm toàn bộ phần đất liền và các",["hải đảo.","đảo ven bờ.","đảo xa bờ.","quần đảo."]],
            [5,'D',"Trong các vùng biển sau đây, vùng nào có diện tích lớn nhất?",["Nội thủy.","Lãnh hải.","Tiếp giáp lãnh hải.","Đặc quyền kinh tế."]],
            [6,'C',"Vùng tiếp giáp lãnh hải của biển nước ta",["là phần ngầm ở dưới đáy biển.","mở rộng không giới hạn dưới biển.","ở phía ngoài lãnh hải rộng 12 hải lý.","được xem như bộ phận của đất liền."]],
            [7,'A',"Vùng nội thủy của biển nước ta",["nằm ở phía trong đường cơ sở.","là phần nằm ngầm ở dưới đáy biển.","bao gồm các quần đảo ở xa bờ.","hợp với lãnh hải rộng 12 hải lý."]],
            [8,'A',"Tính chất nhiệt đới của khí hậu nước ta được quy định bởi",["vị trí trong vùng nội chí tuyến.","địa hình nước ta thấp dần ra biển.","hoạt động của gió phơn Tây Nam.","địa hình nước ta nhiều đồi núi."]],
            [9,'A',"Nước ta nằm trong khu vực nội chí tuyến nên có",["Tín phong hoạt động quanh năm.","thời tiết thay đổi theo không gian.","các loại gió đổi hướng theo mùa.","nhiệt độ tăng theo chiều bắc nam."]],
            [10,'B',"Vị trí địa lí đã làm cho tự nhiên nước ta",["mang tính chất cận xích đạo gió mùa.","phân hóa đa dạng, có nhiều thiên tai.","phân hóa chủ yếu theo độ cao địa hình.","có khí hậu, thời tiết biến đổi khắc nghiệt."]],
            [11,'B',"Nước ta có vị trí địa lý",["phía tây bán đảo Đông Dương.","giáp với Biển Đông rộng lớn.","ở gần với trung tâm châu Á.","trên các vành đai sinh khoáng."]],
            [12,'B',"Nước ta có nguồn tài nguyên khoáng sản phong phú là do vị trí địa lí",["giáp vùng biển rộng lớn, giàu tài nguyên.","nằm liền kề các vành đai sinh khoáng lớn.","nằm trên đường di lưu và di cư sinh vật.","có hoạt động của gió mùa và Tín phong."]],
            [13,'B',"Do lãnh thổ kéo dài trên nhiều vĩ độ nên tự nhiên nước ta có sự phân hóa rõ rệt",["giữa miền núi với đồng bằng.","giữa miền Bắc với miền Nam.","giữa đồng bằng và ven biển.","giữa đất liền và ven biển."]],
            [14,'B',"Sự hình thành các miền tự nhiên khác nhau ở nước ta chủ yếu do",["khí hậu và sông ngòi.","vị trí địa lí và hình thể.","khoáng sản và biển.","gió mùa và dòng biển."]],
            [15,'D',"Vị trí địa lí và hình thể đã tạo nên",["khí hậu nhiệt đới có mùa đông lạnh.","địa hình có tính phân bậc rõ rệt.","tài nguyên khoáng sản phong phú.","sự phân hóa đa dạng của tự nhiên."]],
            [16,'A',"Nhờ tiếp giáp với biển Đông nên khí hậu nước ta có đặc điểm nào sau đây?",["Mùa đông bớt lạnh khô, mùa hè bớt nóng.","Có khí hậu nhiệt đới ẩm và mưa nhiều.","Có sự phân hóa đa dạng giữa các khu vực.","Chịu tác động thường xuyên của gió mùa."]],
            [17,'C',"Do nằm trong khu vực nội chí tuyến nên Biển Đông có",["các vùng biển nông và giáp Thái Bình Dương, biển ẩm, mưa nhiều.","các dòng biển đổi hướng theo mùa, dải hội tụ và áp thấp nhiệt đới.","độ muối khá cao, nhiều ánh sáng, giàu ôxi, nhiệt độ nước biển cao.","biển kín và rộng, khí hậu nhiệt đới gió mùa, độ muối tương đối lớn."]],
            [18,'D',"Nước ta nằm trong vùng nội chí tuyến Bắc bán cầu nên",["chịu ảnh hưởng sâu sắc của Biển Đông.","độ ẩm trong tất cả các tháng đều lớn.","phần lớn các tháng nhiệt độ dưới 20°C.","mỗi năm hai lần Mặt Trời qua thiên đỉnh."]],
            [19,'D',"Vùng đất của nước ta",["lớn hơn vùng biển nhiều lần.","thu hẹp theo chiều bắc - nam.","chỉ giáp biển về phía đông.","gồm phần đất liền và hải đảo."]],
            [20,'C',"Vùng đất của nước ta",["mở rộng đến hết nội thủy.","thu hẹp theo chiều bắc - nam.","có đường biên giới kéo dài.","lớn hơn vùng biển nhiều lần."]],
            [21,'B',"Điểm cực Đông trên đất liền nước ta có",["Tín phong hoạt động quanh năm, mùa đông lạnh.","hai lần Mặt Trời lên thiên đỉnh, mưa lớn cuối năm.","biên độ nhiệt trung bình năm lớn, gió phơn mạnh.","vị trí phía nam dãy Bạch Mã, không có bão nhiệt đới."]],
            [22,'A',"Điểm cực Bắc trên đất liền nước ta có",["Tín phong hoạt động quanh năm, mùa đông lạnh.","hai lần Mặt Trời lên thiên đỉnh, mưa lớn cuối năm.","biên độ nhiệt trung bình năm nhỏ, gió phơn mạnh.","vị trí phía nam dãy Bạch Mã, không có bão nhiệt đới."]],
            [23,'B',"Nước ta tiếp giáp với Biển Đông, nên có",["nhiệt độ trung bình cao.","độ ẩm không khí lớn.","địa hình nhiều đồi núi.","sự phân mùa khí hậu."]],
            [24,'C',"Phát biểu nào sau đây đúng về vị trí địa lí của nước ta?",["Ở trung tâm bán đảo Đông Dương.","Tiếp giáp với Đại Tây Dương.","Trong vùng nhiệt đới bán cầu Bắc.","Trong vùng rất ít thiên tai."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1",
                text: "Cho thông tin sau:\n> Việt Nam nằm gần trung tâm khu vực Đông Nam Á. Trên đất liền điểm cực Bắc nước ta ở 23°23'B, cực Nam ở 8°34'B, cực Tây ở 102°09'Đ và cực Đông ở 109°28'Đ. Vùng biển nước ta kéo dài tới khoảng vĩ độ 6°50'B và từ kinh độ 101°Đ đến 117°20'Đ.",
                subs: {
                    a: "Lãnh thổ phần đất liền nước ta kéo dài khoảng 15 vĩ độ.",
                    b: "Nước ta nằm hoàn toàn trong vùng nội chí tuyến bán cầu Bắc.",
                    c: "Nhờ vị trí địa lí nên nước ta ít chịu ảnh hưởng của thiên tai và biến đổi khí hậu.",
                    d: "Nước ta chịu ảnh hưởng của gió mùa châu Á và Tín phong."
                },
                ans: { a: true, b: true, c: false, d: true }, notes: {}
            },
            {
                num: 2, label: "Câu 2",
                text: "Cho đoạn thông tin sau:\n> Phần đất liền, phạm vi lãnh thổ Việt Nam được xác định bởi các điểm cực: cực Bắc ở khoảng vĩ độ 23°23'B; điểm cực Nam ở khoảng vĩ độ 8°34'B; điểm cực Tây ở khoảng vĩ độ 102°09'Đ; điểm cực Đông ở khoảng vĩ độ 109°28'Đ. Nước ta tiếp giáp với các nước láng giềng với Trung Quốc, Lào, Cam-pu-chia và có chung Biển Đông với nhiều quốc gia.",
                subs: {
                    a: "Biên giới trên đất liền nước ta tiếp giáp với bốn quốc gia.",
                    b: "Việt Nam nằm hoàn toàn trong vùng nội chí tuyến Bắc bán cầu.",
                    c: "Nước ta nằm hoàn toàn ở bán cầu Đông.",
                    d: "Thiên nhiên nước ta chịu ảnh hưởng sâu sắc của biển."
                },
                ans: { a: false, b: true, c: true, d: true }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Biết đường bờ biển nước ta dài 3260 km, đường biên giới trên đất liền dài 4510 km. Tính tỉ lệ % đường bờ biển so với đường biên giới nước ta. *(làm tròn kết quả đến 1 chữ số thập phân)*", ans: "72,3", unit: "%", explanation: "(3260 / 4510) × 100% ≈ 72,3%" },
            { num: 2, text: "Biết đường biên giới của nước ta với Lào dài 2161 km, tổng chiều dài đường biên giới trên đất liền của nước ta dài 4510 km. Hãy cho biết, chiều dài đường biên giới của nước ta với Lào chiếm tỉ lệ bao nhiêu % so với tổng chiều dài đường biên giới trên đất liền của nước ta? *(làm tròn kết quả đến 1 chữ số thập phân)*", ans: "47,9", unit: "%", explanation: "(2161 / 4510) × 100% ≈ 47,9%" },
            { num: 3, text: "Vùng biển có ranh giới ngoài được xác định là biên giới quốc gia trên biển của nước ta rộng bao nhiêu km tính từ đường cơ sở? (1 hải lí = 1852 m). *(làm tròn kết quả đến 1 chữ số thập phân)*", ans: "22,2", unit: "km", explanation: "Lãnh hải rộng 12 hải lí ⇒ 12 × 1,852 = 22,224 ≈ 22,2 km" }
        ]
    },
    {
        id: 2,
        title: "Thiên nhiên nhiệt đới ẩm gió mùa",
        mcq: [
            [1,'B',"Loại gió thổi quanh năm ở nước ta là",["Tây ôn đới.","Tín phong.","gió phơn.","gió mùa."]],
            [2,'C',"Do tác động của GMĐB nên nửa đầu mùa đông ở miền Bắc nước ta thường có thời tiết",["lạnh, ẩm.","ấm, ẩm.","lạnh, khô.","ấm, khô."]],
            [3,'D',"Chế độ dòng chảy của sông ngòi nước ta theo sát",["hướng các dòng sông.","hướng các dãy núi.","chế độ nhiệt.","chế độ mưa."]],
            [4,'B',"Hệ quả của quá trình xâm thực mạnh ở vùng đồi núi nước ta là quá trình gì ở đồng bằng?",["Phong hóa.","Bồi tụ.","Bóc mòn.","Rửa trôi."]],
            [5,'C',"Gió mùa đông bắc xuất phát từ",["biển Đông.","Ấn Độ Dương.","áp cao Xi-bia.","vùng núi cao."]],
            [6,'B',"Gió mùa đông bắc thổi vào nước ta theo hướng",["tây bắc.","đông bắc.","đông nam.","tây nam."]],
            [7,'B',"Tính chất của gió mùa mùa hạ là",["nóng, khô.","nóng, ẩm.","lạnh, ẩm.","lạnh, khô."]],
            [8,'B',"Gió mùa đông bắc tạo nên một mùa đông lạnh ở",["miền Trung.","miền Bắc.","miền Nam.","Tây Nguyên."]],
            [9,'D',"Gió mùa mùa hạ hoạt động ở nước ta vào thời gian nào sau đây?",["Tháng 6 đến 10.","Tháng 8 đến 10.","Tháng 1 đến 12.","Tháng 5 đến 10."]],
            [10,'D',"Loại đất chiếm diện tích lớn nhất ở nước ta là",["đất xám bạc màu.","đất mùn thô.","đất phù sa.","đất feralit."]],
            [11,'A',"Nước ta có khoảng bao nhiêu con sông dài trên 10km?",["2360.","2620.","3260.","3630."]],
            [12,'C',"Tính chất nhiệt đới của khí hậu nước ta được quy định bởi",["ảnh hưởng của biển Đông rộng lớn.","ảnh hưởng sâu sắc hoàn lưu gió mùa.","vị trí nằm trong vùng nội chí tuyến.","chuyển động biểu kiến của Mặt Trời."]],
            [13,'B',"Vào mùa đông, gió mùa Đông Bắc ở miền Bắc nước ta thổi xen kẽ với",["gió Tây ôn đới.","Tín phong bán cầu Bắc.","phơn Tây Nam.","Tín phong bán cầu Nam."]],
            [14,'A',"Gió nào sau đây gây mưa phùn ở vùng ven biển và các đồng bằng Bắc Bộ, BTB?",["Gió mùa Đông Bắc.","Tín phong bán cầu Bắc.","Gió phơn Tây Nam.","Tín phong bán cầu Nam."]],
            [15,'C',"Gió mùa đông bắc hoạt động vào thời gian nào sau đây?",["Thu - đông.","Tháng 5 đến tháng 10.","Tháng 11 đến tháng 4.","Mùa đông."]],
            [16,'A',"Vào đầu mùa hạ, gió mùa mùa hạ xuất phát từ đâu?",["Áp cao bắc Ấn Độ Dương.","Biển Đông.","Áp cao cận chí tuyến bán cầu Nam.","Cao áp Xi bia."]],
            [17,'C',"Gió phơn Tây Nam làm cho khí hậu vùng đồng bằng ven biển Trung Bộ nước ta có",["mưa nhiều vào thu đông.","lượng bức xạ Mặt Trời lớn.","thời tiết đầu hạ khô nóng.","hai mùa khác nhau rõ rệt."]],
            [18,'A',"Khối khí nhiệt đới ẩm Bắc ÂĐD làm cho khí hậu vùng đồng bằng Nam Bộ nước ta có",["mưa lớn vào đầu mùa hạ.","lượng bức xạ Mặt Trời lớn.","hai mùa khác nhau rõ rệt.","mưa nhiều vào thu đông."]],
            [19,'D',"Gió tín phong nửa cầu Bắc chiếm ưu thế từ khu vực dãy Bạch Mã trở vào Nam có hướng",["Tây Bắc.","Tây Nam.","Đông Nam.","Đông Bắc."]],
            [20,'C',"Gió Tín Phong hoạt động mạnh nhất vào thời kì nào sau đây?",["Mùa hạ và mùa thu.","Mùa đông và mùa xuân.","Mùa xuân và mùa thu.","Mùa hạ và mùa xuân."]],
            [21,'D',"Loại gió nào sau đây gây mưa trên phạm vi cả nước vào mùa hạ?",["Gió Đông Nam đã biến tính.","Gió Tín phong bán cầu Bắc.","Gió Tây Nam từ vịnh Bengan.","Gió Tín phong bán cầu Nam."]],
            [22,'B',"Loại gió thịnh hành từ tháng 11 - tháng 4 năm sau ở phần lãnh thổ phía Nam nước ta là",["gió mùa Đông Bắc.","Tín phong bán cầu Bắc.","gió mùa Tây Nam.","Tín phong bán cầu Nam."]],
            [23,'A',"Loại gió nào sau đây gây mưa lớn cho Nam Bộ nước ta vào giữa và cuối mùa hạ?",["Gió mùa Tây Nam.","Tín phong bán cầu Bắc.","Gió phơn Tây Nam.","Gió mùa Đông Bắc."]],
            [24,'B',"Nhân tố chủ yếu tạo nên mùa khô ở Tây Nguyên là",["gió phơn Tây Nam.","Tín phong bán cầu Bắc.","gió mùa Đông Bắc.","gió mùa Tây Nam."]],
            [25,'A',"Nơi chịu ảnh hưởng mạnh nhất của gió mùa Đông Bắc là",["Đông Bắc và đồng bằng Bắc Bộ.","Tây Bắc và đồng bằng Bắc Bộ.","Đông Bắc và Bắc Trung Bộ.","Tây Bắc và Bắc Trung Bộ."]],
            [26,'C',"Thời tiết nóng và khô ở ven biển Trung bộ và phần nam của khu vực Tây Bắc nước ta do loại gió nào sau đây gây ra?",["Gió mùa Đông Bắc.","Tín phong bán cầu Nam.","Gió Tây Nam đầu mùa.","Tín phong bán cầu Bắc."]],
            [27,'C',"Hậu quả của quá trình xâm thực mạnh gây ra ở miền núi là",["tạo thành nhiều phụ lưu.","tạo nên các cao nguyên lớn.","địa hình chia cắt, rửa trôi.","tạo thành dạng địa hình mới."]],
            [28,'C',"Gió phơn Tây Nam làm cho khí hậu vùng đồng bằng ven biển Trung Bộ nước ta có",["mưa nhiều vào thu đông.","lượng bức xạ Mặt Trời lớn.","thời tiết đầu hạ khô nóng.","hai mùa khác nhau rõ rệt."]],
            [29,'D',"Tín phong bán cầu Bắc làm cho khí hậu vùng ven biển Trung Bộ nước ta có",["mưa lớn vào đầu mùa hạ.","lượng bức xạ Mặt Trời lớn.","hai mùa khác nhau rõ rệt.","mưa nhiều vào thu đông."]],
            [30,'B',"\"Gió mùa Đông Nam\" hoạt động ở Bắc Bộ có nguồn gốc từ",["áp cao cận chí tuyến bán cầu Bắc.","áp cao cận chí tuyến bán cầu Nam.","khối khí cực lục địa từ áp cao Xibia.","khối khí nhiệt đới ẩm Bắc Ấn Độ Dương."]],
            [31,'D',"Sông ngòi nước ta có tổng lượng nước lớn chủ yếu do",["địa hình đồi núi thấp chiếm ưu thế và lượng mưa lớn.","thảm thực vật có độ che phủ cao và lượng mưa lớn.","lượng mưa lớn trên đồi núi dốc và ít lớp phủ thực vật.","mưa lớn và nguồn nước từ bên ngoài lãnh thổ chảy vào."]],
            [32,'B',"Nguyên nhân gây mưa chủ yếu vào mùa hạ cho nước ta là do",["khối khí chí tuyến bắc Ấn Độ Dương.","gió mùa Tây Nam và dải hội tụ nhiệt đới.","địa hình và hoàn lưu khí quyển.","hoạt động của bão và gió Tín phong."]],
            [33,'B',"Mùa khô ở miền Bắc nước ta không sâu sắc như ở miền Nam chủ yếu do ở đây có",["sương muối.","mưa phùn.","gió lạnh.","tuyết rơi."]],
            [34,'A',"Sự hình thành gió phơn Tây Nam ở các đồng bằng ven biển miền Trung nước ta là do tác động kết hợp của",["gió tây nam từ Bắc Ấn Độ Dương đến và dãy Trường Sơn.","gió mùa Tây Nam từ Nam bán cầu lên và dãy Trường Sơn.","địa hình núi đồi kéo dài ở phía tây và Tín phong bán cầu Bắc.","lãnh thổ hẹp ngang và hoạt động của các loại gió vào mùa hạ."]],
            [35,'B',"Các nhân tố nào sau đây là chủ yếu tạo nên mùa mưa ở Trung Bộ nước ta?",["Gió mùa Đông Bắc, gió Tây, áp thấp và dải hội tụ nhiệt đới.","Gió mùa Tây Nam, dải hội tụ nhiệt đới, gió đông bắc và bão.","Tín phong bán cầu Bắc, gió Tây, bão và dải hội tụ nhiệt đới.","Tín phong bán cầu Bắc, gió tây nam, áp thấp nhiệt đới, bão."]],
            [36,'C',"Mưa vào mùa hạ nước ta chủ yếu là do tác động kết hợp của",["tín phong bán cầu Bắc và dải hội tụ nhiệt đới.","khối khí hướng ĐB và hoạt động của bão.","khối khí hướng tây nam và dải hội tụ nhiệt đới.","gió hướng TN từ Bắc Ấn Độ Dương và bão."]],
            [37,'A',"Nguyên nhân chủ yếu nào sau đây làm cho sông ngòi nước ta giàu phù sa?",["Xâm thực mạnh ở vùng đồi núi.","Đất feralit có tầng phong hóa dày.","Vùng đồi núi có diện tích rộng lớn.","Phong hóa hóa học ở vùng đồi núi."]],
            [38,'B',"Sự phân hóa đa dạng của thiên nhiên nước ta có ảnh hưởng đến sự phát triển kinh tế:",["Tạo nên sự đa dạng về các nguồn tài nguyên thiên nhiên.","Là cơ sở phân vùng kinh tế với các sản phẩm đặc trưng.","Cho phép sản xuất nông nghiệp quy mô lớn ở các vùng.","Giảm tính liên kết trong phát triển kinh tế giữa các vùng."]],
            [39,'C',"Tính chất NĐAGM của sông ngòi nước ta biểu hiện qua đặc điểm nào sau đây?",["Sông ngòi hướng tây bắc – đông nam.","Diện tích lưu vực các sông khác nhau.","Chế độ nước sông thay đổi theo mùa.","Độ dốc lòng sông ở vùng đồi núi lớn."]],
            [40,'A',"Sự khác nhau về mùa khí hậu giữa sườn Đông Trường Sơn và Tây Nguyên chủ yếu do tác động kết hợp của",["các loại gió và dãy Trường Sơn Nam.","dải hội tụ nhiệt đới và các cao nguyên.","bão và các đồng bằng nhỏ hẹp ven biển.","Tín phong bán cầu Bắc và các đỉnh núi."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1 (Bảng số liệu Hà Nội)",
                text: "Cho bảng số liệu sau:\n**Nhiệt độ và lượng mưa trung bình các tháng của Hà Nội (trạm Hà Nội)**\n| Tháng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| Nhiệt độ (°C) | 16,4 | 17,0 | 20,2 | 23,7 | 27,3 | 28,8 | 28,9 | 28,2 | 27,2 | 24,6 | 21,4 | 18,2 |\n| Lượng mưa (mm) | 18,6 | 26,2 | 43,8 | 90,1 | 188,5 | 230,9 | 288,2 | 318,0 | 265,4 | 130,7 | 43,4 | 23,4 |\n*(Nguồn: Niên giám thống kê Việt Nam 2021, NXB thống kê, 2022)*",
                subs: {
                    a: "Nhiệt độ trung bình năm của Hà Nội là 25,5°C, biên độ nhiệt năm là 12,5°C.",
                    b: "Tổng lượng mưa lớn đạt 1667,2 mm, mùa mưa kéo dài từ tháng 5 đến tháng 9.",
                    c: "Tính chất khí hậu của Hà Nội là nhiệt đới ẩm gió mùa, có một mùa đông lạnh.",
                    d: "Biểu đồ kết hợp là dạng biểu đồ thích hợp nhất để thể hiện nhiệt độ và lượng mưa trung bình các tháng của Hà Nội."
                },
                ans: { a: false, b: false, c: true, d: true }, notes: { a: "TB năm là 23,5°C", b: "Mùa mưa từ tháng 5 đến tháng 10" }
            },
            {
                num: 2, label: "Câu 2 (Miền Bắc và Đông Bắc Bắc Bộ)",
                text: "Cho thông tin sau:\n> Địa hình của miền chủ yếu là đồi núi thấp và đồng bằng, có nhiều dãy núi hướng vòng cung. Khí hậu NĐAGM có mùa đông lạnh và kéo dài nhất nước ta. Cảnh quan thiên nhiên tiêu biểu là rừng nhiệt đới ẩm gió mùa. Ngoài ra, ở vùng núi cao có sự xuất hiện của các loài sinh vật cận nhiệt và ôn đới.",
                subs: {
                    a: "Nội dung trên thể hiện đặc điểm tự nhiên của miền Tây Bắc và Bắc Trung Bộ.",
                    b: "Trong miền, thành phần loài sinh vật nhiệt đới chiếm ưu thế với các kiểu rừng nhiệt đới ẩm gió mùa, rừng trên núi đá vôi.",
                    c: "Thực vật chính của miền là các cây họ dầu, săng lẻ, tếch,... Ở những nơi có mùa khô sâu sắc, kéo dài xuất hiện cây chịu hạn, rụng lá.",
                    d: "Mùa đông lạnh và kéo dài nhất nước ta chủ yếu do các dãy núi chạy theo hướng vòng cung."
                },
                ans: { a: false, b: true, c: false, d: false }, notes: {}
            },
            {
                num: 3, label: "Câu 3 (Biểu đồ In-đô-nê-xi-a)",
                text: "Cho số liệu biểu đồ:\n**Trị giá xuất khẩu, nhập khẩu hàng hóa và dịch vụ của In-đô-nê-xi-a giai đoạn 2019 - 2022** *(Đơn vị: Tỉ USD)*\n| Năm | 2019 | 2020 | 2021 | 2022 |\n| Xuất khẩu | 208,1 | 183,5 | 254,0 | 323,1 |\n| Nhập khẩu | 213,0 | 167,6 | 222,9 | 275,7 |\n*(Nguồn: Niên giám Thống kê Việt Nam năm 2023, Nxb Thống kê 2024)*",
                subs: {
                    a: "Năm 2022, In-đô-nê-xi-a có cán cân thương mại xuất siêu với trị giá cao nhất.",
                    b: "Từ năm 2019 đến năm 2022, In-đô-nê-xi-a có cán cân thương mại xuất siêu.",
                    c: "Trị giá xuất khẩu và nhập khẩu của In-đô-nê-xi-a có biến động trong giai đoạn 2019 - 2022.",
                    d: "Năm 2022 so với 2019, trị giá nhập khẩu của In-đô-nê-xi-a tăng nhanh hơn trị giá xuất khẩu."
                },
                ans: { a: true, b: false, c: true, d: false }, notes: { b: "Năm 2019 nhập siêu" }
            }
        ],
        short: [
            { num: 1, text: "Cho bảng số liệu sau:\n**Nhiệt độ trung bình các tháng trong năm của trạm khí tượng Huế.** *(Đơn vị: °C)*\n| Tháng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| Nhiệt độ | 18,2 | 21,1 | 24,3 | 26,8 | 29,4 | 30,6 | 30,0 | 30,5 | 27,2 | 25,5 | 22,8 | 20,4 |\nCăn cứ vào bảng số liệu trên cho biết biên độ nhiệt độ của Huế *(làm tròn kết quả đến một chữ số thập phân của °C)*.", ans: "12,4", unit: "°C", explanation: "Biên độ nhiệt của Huế: 30,6 - 18,2 = 12,4°C" },
            { num: 2, text: "Cho bảng số liệu:\n**Lượng mưa các tháng tại Huế năm 2022.** *(Đơn vị: mm)*\n| Tháng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| Lượng mưa | 95,6 | 70,8 | 128,3 | 381 | 157,3 | 33,8 | 61,3 | 157,5 | 448,8 | 1366,5 | 226,4 | 786,6 |\nCăn cứ vào bảng số liệu trên, tính tổng lượng mưa của Huế năm 2022 *(làm tròn kết quả đến hàng đơn vị của mm)*.", ans: "3914", unit: "mm", explanation: "Tổng lượng mưa của Huế năm 2022: 3913,9 ≈ 3914 mm" }
        ]
    },
    {
        id: 3,
        title: "Sự phân hóa đa dạng của thiên nhiên",
        mcq: [
            [1,'B',"Khí hậu miền Nam Trung Bộ và Nam Bộ có đặc điểm nào sau đây?",["Nóng, ẩm quanh năm.","Cận xích đạo gió mùa.","Tính chất ôn hòa.","Khô hạn quanh năm."]],
            [2,'C',"Thiên nhiên vùng núi Đông Bắc nước ta có đặc điểm nào sau đây?",["Cảnh quan cận xích đạo gió mùa.","Cảnh quan nhiệt đới nóng quanh năm.","Mang sắc thái cận nhiệt đới gió mùa.","Cảnh quan giống như vùng ôn đới."]],
            [3,'D',"Đặc điểm thiên nhiên nổi bật của miền Bắc và Đông Bắc Bắc Bộ nước ta là",["khí hậu cận xích đạo gió mùa với nền nhiệt độ cao quanh năm.","địa hình có các sơn nguyên bóc mòn và các cao nguyên badan.","các dãy núi xen kẽ thung lũng sông hướng tây bắc - đông nam.","gió mùa Đông Bắc hoạt động, có mùa đông lạnh nhất ở nước ta."]],
            [4,'A',"Cảnh quan thiên nhiên tiêu biểu cho vùng lãnh thổ phía Bắc là đới rừng",["nhiệt đới gió mùa.","xa van và cây bụi.","cận nhiệt đới.","ôn đới gió mùa."]],
            [5,'B',"Cảnh quan thiên nhiên tiêu biểu cho vùng lãnh thổ phía Nam là",["rừng nhiệt đới ẩm gió mùa.","rừng cận xích đạo gió mùa.","rừng cận nhiệt đới khô.","rừng xích đạo gió mùa."]],
            [6,'D',"Đặc điểm khí hậu nào sau đây thuộc đai ôn đới gió mùa trên núi?",["Nhiệt độ tháng lạnh nhất trên 10°C.","Nhiệt độ tháng nóng nhất trên 35°C.","Nhiệt độ trung bình năm dưới 5°C.","Nhiệt độ trung bình năm dưới 15°C."]],
            [7,'C',"Đai ôn đới gió mùa trên núi chỉ có ở",["Trường Sơn Nam.","Trường Sơn Bắc.","Hoàng Liên Sơn.","Dãy Bạch Mã."]],
            [8,'C',"Đặc điểm nổi bật của địa hình miền Bắc và Đông Bắc Bắc Bộ là",["chủ yếu là đồi núi cao; đồng bằng mở rộng.","gồm 4 cánh cung lớn; đồng bằng mở rộng.","chủ yếu là đồi núi thấp; đồng bằng mở rộng.","chủ yếu là núi cao, địa hình ven biển đa dạng."]],
            [9,'C',"Nhóm đất có diện tích lớn nhất trong đai nhiệt đới gió mùa là",["đất phù sa.","đất feralit có mùn.","đất feralit.","đất xám phù sa cổ."]],
            [10,'A',"Đặc trưng khí hậu của phần lãnh thổ phía Bắc là",["Nhiệt đới ẩm gió mùa có mùa đông lạnh.","Cận nhiệt đới gió mùa có mùa đông lạnh.","Cận xích đạo gió mùa nóng quanh năm.","Nhiệt đới khô gió mùa có mùa đông lạnh."]],
            [11,'C',"Theo độ cao, thiên nhiên nước ta phân hóa thành bao nhiêu đai?",["5.","4.","3.","2."]],
            [12,'A',"Biên độ nhiệt độ năm ở phía Bắc cao hơn ở phía Nam, chủ yếu vì phía Bắc",["có một mùa đông lạnh.","có gió phơn Tây Nam.","nằm gần chí tuyến hơn.","có địa hình cao hơn."]],
            [13,'A',"Sự phân hóa thiên nhiên giữa hai khu vực Đông và Tây của dãy TrSN chủ yếu do",["tác động của gió mùa và hướng các dãy núi.","độ cao địa hình và ảnh hưởng của biển.","ảnh hưởng của biển và lớp phủ thực vật.","độ cao địa hình và hướng các dãy núi."]],
            [14,'A',"Cảnh sắc thiên nhiên phần lãnh thổ phía Bắc thay đổi theo mùa do",["sự phân mùa nóng, lạnh.","thiên nhiên phân hóa theo độ cao.","sự phân hóa lượng mưa.","sự phân hóa theo chiều đông - tây."]],
            [15,'B',"Điểm khác biệt về khí hậu của Nam Bộ so với Duyên hải Nam Trung Bộ là",["mùa mưa ngắn hơn.","mùa mưa sớm hơn.","khí hậu cận xích đạo.","nóng quanh năm."]],
            [16,'C',"Mùa mưa ở Tây Nguyên thường diễn ra vào thời gian nào sau đây?",["Quanh năm.","Mùa xuân.","Mùa hạ.","Thu đông."]],
            [17,'A',"Tây Nguyên có sự đối lập với đồng bằng ven biển miền Trung về",["mùa mưa, mùa khô.","hướng gió.","mùa nóng, mùa lạnh.","mùa bão."]],
            [18,'A',"Điểm giống nhau về khí hậu của Duyên hải Nam Trung Bộ và Tây Nguyên là",["phân chia hai mùa mưa khô rõ rệt.","mùa mưa lùi dần về thu đông.","biên độ nhiệt trung bình năm lớn.","mùa hạ có gió phơn Tây Nam."]],
            [19,'A',"Sự phân hóa khí hậu theo độ cao đã tạo khả năng cho vùng nào ở nước ta trồng được nhiều loại cây từ nhiệt đới, cận nhiệt đới và cả ôn đới?",["Tây Bắc.","Đồng bằng sông Hồng.","Tây Nguyên.","Bắc Trung Bộ."]],
            [20,'A',"Khí hậu và thiên nhiên giữa vùng núi ĐB và TB có sự khác nhau chủ yếu là do",["hướng núi và độ cao địa hình.","hướng gió và độ cao địa hình.","độ cao địa hình và hướng nghiêng.","hướng nghiêng và hướng gió."]],
            [21,'B',"Nhân tố nào sau đây là chủ yếu tạo ra sự phân hóa thiên nhiên theo vĩ độ ở nước ta?",["Địa hình.","Khí hậu.","Đất đai.","Sinh vật."]],
            [22,'D',"Nước ta có sự đa dạng về cơ cấu cây trồng, vật nuôi chủ yếu là do",["có nguồn nhiệt ẩm dồi dào.","mạng lưới sông ngòi dày đặc.","có nhiều đồng bằng phì nhiêu.","khí hậu phân hóa đa dạng."]],
            [23,'B',"Nguyên nhân nào sau đây là chủ yếu làm cho miền Bắc và Đông Bắc Bắc Bộ chịu tác động mạnh của gió mùa Đông Bắc?",["Độ cao và hướng các dãy núi.","Vị trí địa lí và hướng các dãy núi.","Vị trí địa lí và độ cao địa hình.","Hướng các dãy núi và biển Đông."]],
            [24,'A',"Đặc điểm chung về tự nhiên của vùng đồng bằng Bắc Bộ và Nam Bộ nước ta là",["mở rộng với bãi triều thấp phẳng, thềm lục địa rộng và nông.","gồm nhiều đồng bằng nhỏ hẹp, đường bờ biển khúc khuỷu.","tiếp giáp với các vùng biển sâu, thềm lục địa thu hẹp nhanh.","thiên nhiên khắc nghiệt, đất đai đa dạng song kém màu mỡ."]],
            [25,'C',"Đặc điểm thiên nhiên của miền Bắc và Đông Bắc Bắc Bộ là",["có mùa đông lạnh, các loài thực vật phương Bắc chiếm ưu thế.","gió mùa Đông Bắc suy giảm ảnh hưởng, tính nhiệt đới tăng dần.","đồi núi thấp chiếm phần lớn diện tích, có bốn cánh cung núi lớn.","biên độ nhiệt độ trung bình năm nhỏ, có mùa mưa và khô rõ rệt."]],
            [26,'C',"Ở miền Bắc và Đông Bắc Bắc Bộ, sự hạ thấp đai cao cận nhiệt đới chủ yếu do",["đồi núi thấp chiếm phần lớn diện tích.","ảnh hưởng của gió mùa Đông Nam.","hoạt động mạnh của gió mùa Đông Bắc.","hướng vòng cung của các dãy núi."]],
            [27,'D',"Sự phân hóa thiên nhiên theo chiều Bắc - Nam ở nước ta chủ yếu là do",["Tín phong bán cầu Bắc hoạt động, độ cao địa hình.","ảnh hưởng sâu sắc của biển Đông, hướng núi chính.","nhiều dãy núi đâm ngang ra biển, lãnh thổ hẹp ngang.","hình dạng lãnh thổ, hoạt động của gió mùa Đông Bắc."]],
            [28,'D',"Sự khác nhau về chế độ mưa giữa vùng núi TB và ĐB chủ yếu do tác động kết hợp của",["bão, dải hội tụ nhiệt đới, Tín phong bán cầu Bắc và độ dốc các sườn núi.","gió mùa Đông Bắc, gió mùa Tây Nam và các dãy núi hướng vòng cung.","vị trí gần hay xa biển và độ cao của các đỉnh núi, hướng của các dãy núi.","gió theo hướng tây nam, gió theo hướng đông bắc và địa hình vùng núi."]],
            [29,'A',"Phần lãnh thổ phía Nam nước ta có lượng bốc hơi nước cao hơn phần lãnh thổ phía Bắc chủ yếu do",["vị trí gần xích đạo và tác động của Tín phong bán cầu Bắc.","tiếp giáp Biển Đông và tác động của Tín phong bán cầu Bắc.","nằm trong vùng nội chí tuyến, gió Tây Nam hoạt động mạnh.","không chịu ảnh hưởng của gió mùa Đông Bắc, lãnh thổ rộng."]],
            [30,'B',"Miền Nam Trung Bộ và Nam Bộ có biên độ nhiệt độ năm nhỏ chủ yếu do tác động của",["các gió mùa hạ, thời gian Mặt Trời lên thiên đỉnh, gió mùa Đông Bắc.","thời gian Mặt Trời lên thiên đỉnh, gió, vị trí ở gần vùng xích đạo.","địa hình cao nguyên, gió mùa đông, thời gian Mặt Trời lên thiên đỉnh.","vùng biển rộng, thời gian Mặt Trời lên thiên đỉnh, vị trí ở xa chí tuyến."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1 (Chế độ mưa)",
                text: "Cho thông tin sau:\n> Điểm nổi bật nữa của chế độ mưa ở nước ta là mưa theo mùa, do gió mùa mùa đông khô, tương phản với gió mùa mùa hạ ẩm. Mùa khô mưa ít, có tháng không mưa giọt nào, còn mùa mưa thì chiếm đến 80 - 85% lượng mưa năm và tháng mưa ít nhất cũng phải từ 100 mm trở lên, còn tháng mưa nhiều nhất thì có thể tới 300 - 600 mm. Trên cả nước mùa mưa và mùa khô trong các vùng không khớp hẳn với nhau.",
                subs: {
                    a: "Khí hậu nước ta phân thành hai mùa mưa, khô rõ rệt nhưng khác biệt giữa các vùng.",
                    b: "Mùa mưa ở Bắc Bộ và Nam Bộ vào mùa hạ, còn Tây Nguyên là vào thu đông.",
                    c: "Mùa mưa ở Trung Bộ vào thu đông do tác động của gió đông bắc và gió TBg.",
                    d: "Nam Bộ có mùa khô sâu sắc hơn Bắc Bộ do tác động của vị trí, gió mùa Tây Nam."
                },
                ans: { a: true, b: false, c: false, d: false }, notes: {}
            },
            {
                num: 2, label: "Câu 2 (Sinh vật)",
                text: "Cho thông tin sau:\n> Sinh vật của nước ta đa dạng về thành phần loài, hệ sinh thái và có sự phân hóa. Trong đó, sinh vật nhiệt đới chiếm ưu thế, ngoài ra còn có các loài sinh vật nguồn gốc cận nhiệt và ôn đới. Hệ sinh thái đặc trưng là kiểu rừng nhiệt đới gió mùa gồm các loại rừng chủ yếu như rừng nhiệt đới gió mùa thường xanh, rừng gió mùa nửa rụng lá,... Tuy nhiên, hệ sinh thái này ở nước ta đang bị suy giảm nên cần có các biện pháp khoanh nuôi và bảo vệ hợp lí.",
                subs: {
                    a: "Bảo vệ hệ sinh thái rừng nhiệt đới gió mùa sẽ đẩy nhanh tăng trưởng kinh tế và chuyên môn hóa ngành nông nghiệp ở nước ta.",
                    b: "Sự xuất hiện các loài thực vật nguồn gốc cận nhiệt và ôn đới ở nước ta chủ yếu do vị trí địa lí nằm trong vùng nội chí tuyến, có nhiều loại đất.",
                    c: "Hệ sinh thái rừng nhiệt đới gió mùa chiếm ưu thế ở khu vực đồi núi thấp của nước ta chủ yếu do đặc điểm khí hậu và địa hình quy định.",
                    d: "Nước ta có nhiều loại rừng thuộc hệ sinh thái rừng nhiệt đới gió mùa."
                },
                ans: { a: false, b: false, c: true, d: true }, notes: {}
            },
            {
                num: 3, label: "Câu 3 (Đất)",
                text: "Cho thông tin sau:\n> Đất của nước ta đa dạng và có sự phân hóa. Quá trình feralit là quá trình hình thành đất đặc trưng ở nước ta. Đất feralit chiếm diện tích lớn nhất ở vùng đồi núi thấp. Ngoài ra, theo độ cao địa hình đất feralit có mùn xuất hiện ở đai cận nhiệt đới gió mùa trên núi. Nhóm đất feralit dễ bị suy thoái, gây khó khăn cho sản xuất nông nghiệp.",
                subs: {
                    a: "Đất feralit ở nước ta dễ bị suy thoái chủ yếu do sự phân bậc của địa hình nên cần đẩy mạnh thâm canh, tăng vụ trên các vùng đất dốc.",
                    b: "Đất feralit có mùn xuất hiện ở đai cận nhiệt đới gió mùa trên núi của nước ta là do càng lên cao tốc độ phân hủy chất hữu cơ trong đất diễn ra càng nhanh.",
                    c: "Nhóm đất feralit có diện tích lớn nhất ở vùng đồi núi thấp của nước ta chủ yếu do đặc điểm khí hậu và địa hình quy định.",
                    d: "Đất feralit ở nước ta thường chua và có màu đỏ vàng."
                },
                ans: { a: false, b: false, c: true, d: true }, notes: { b: "Càng lên cao nhiệt độ giảm nên quá trình phân hủy chất hữu cơ chậm lại" }
            },
            {
                num: 4, label: "Câu 4 (Miền Nam Trung Bộ và Nam Bộ)",
                text: "Cho thông tin sau:\n> Địa hình của miền khá phức tạp, gồm các khối núi, các cao nguyên badan xếp tầng, đồng bằng châu thổ rộng lớn và đồng bằng nhỏ hẹp ven biển. Khí hậu mang tính chất cận xích đạo gió mùa, nền nhiệt độ cao hơn các miền khác, số giờ nắng nhiều, biên độ nhiệt độ trung bình năm nhỏ, phổ biến dưới 10°C, có sự phân hóa mùa mưa và mùa khô sâu sắc. Sông ngòi có sự khác biệt giữa các khu vực. Cảnh quan thiên nhiên điển hình của miền là đới rừng cận xích đạo gió mùa với các loài nhiệt đới và xích đạo chiếm ưu thế.",
                subs: {
                    a: "Nội dung trên thể hiện đặc điểm tự nhiên của miền Tây Bắc và Bắc Trung Bộ.",
                    b: "Thành phần sinh vật của miền đa dạng, xuất hiện các loài cây chịu hạn, rụng lá theo mùa.",
                    c: "Trong miền có sự phân hóa mùa mưa và khô rõ rệt, mưa nhiều vào mùa hạ, mưa ít vào thu – đông.",
                    d: "Biên độ nhiệt độ trung bình năm của miền nhỏ do lãnh thổ kéo dài, vị trí gần chí tuyến Bắc và ít chịu ảnh hưởng của gió mùa Đông Bắc."
                },
                ans: { a: false, b: true, c: false, d: false }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Theo quy luật đai cao, cứ lên cao 100 m thì nhiệt độ không khí sẽ giảm 0,6°C. Khi nhiệt độ không khí ở chân núi Phan-xi-păng là 22°C thì tại độ cao 2500 m sườn đón gió của đỉnh núi này có nhiệt độ là bao nhiêu °C?", ans: "7", unit: "°C", explanation: "22 - (2500 / 100) × 0,6 = 7°C" },
            { num: 2, text: "Cho bảng số liệu:\n**Nhiệt độ trung bình các tháng của Hà Nội và Cà Mau năm 2022.** *(Đơn vị: °C)*\n| Tháng | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |\n| Hà Nội | 18,6 | 15,3 | 23,1 | 24,8 | 26,8 | 31,4 | 30,6 | 29,9 | 29,0 | 26,2 | 26,0 | 17,8 |\n| Cà Mau | 27,1 | 27,9 | 28,0 | 28,7 | 28,6 | 28,7 | 27,9 | 27,8 | 27,4 | 27,7 | 26,7 | 26,6 |\nCho biết nhiệt độ trung bình năm của Hà Nội thấp hơn nhiệt độ trung bình năm của Cà Mau bao nhiêu °C? *(làm tròn đến một chữ số thập phân của °C)*", ans: "2,8", unit: "°C", explanation: "Nhiệt độ TB năm Cà Mau (27,76°C) - Hà Nội (24,96°C) = 2,8°C" }
        ]
    },
    {
        id: 4,
        title: "Sử dụng hợp lí tài nguyên thiên nhiên và bảo vệ môi trường",
        mcq: [
            [1,'C',"Nguyên nhân chủ yếu làm cho diện tích rừng tự nhiên nước ta suy giảm nhanh là",["biến đổi khí hậu.","rừng trồng ít.","khai thác quá mức.","chiến tranh."]],
            [2,'B',"Phát biểu nào sau đây đúng về tài nguyên rừng của nước ta hiện nay?",["Chất lượng rừng đã phục hồi hoàn toàn.","Rừng nghèo và mới phục hồi chiếm tỉ lệ lớn.","Diện tích rừng giảm nhanh, liên tục.","Diện tích rừng giàu chiếm tỉ lệ lớn."]],
            [3,'A',"Tính đa dạng sinh học cao thể hiện ở",["số lượng thành phần loài.","sự phát triển của sinh vật.","diện tích rừng lớn.","sự phân bố sinh vật."]],
            [4,'D',"Tài nguyên sinh vật nước ta đang bị suy giảm biểu hiện ở",["số lượng cá thể các loài động vật, thực vật tăng.","số lượng cá thể và loài hoang dã tăng.","hệ sinh thái rừng nguyên sinh chiếm diện tích lớn nhất.","một số loài động vật, thực vật có nguy cơ tuyệt chủng."]],
            [5,'C',"Hoạt động nông nghiệp nào sau đây có nguy cơ cao dẫn tới suy giảm tài nguyên đất?",["Đẩy mạnh thâm canh, tăng vụ.","Tăng cường việc trồng lúa nước.","Sử dụng thuốc trừ sâu, phân hóa học.","Áp dụng nhiều kĩ thuật khác nhau."]],
            [6,'D',"Biểu hiện của sự suy thoái tài nguyên đất ở khu vực đồi núi là",["nhiễm mặn.","nhiễm phèn.","glây hóa.","xói mòn."]],
            [7,'C',"Biện pháp nào là chủ yếu nhất để cải tạo đất hoang, đồi núi trọc?",["Đầu tư thủy lợi, làm ruộng bậc thang.","Trồng cây theo băng, đào hố vảy cá.","Phát triển mô hình nông - lâm kết hợp.","Bảo vệ đất rừng và trồng rừng mới."]],
            [8,'A',"Biện pháp để bảo vệ tài nguyên đất nông nghiệp ở vùng đồng bằng là",["canh tác hợp lí, chống ô nhiễm đất đai.","áp dụng biện pháp nông - lâm kết hợp.","tổ chức định canh, định cư cho người dân.","thực hiện kĩ thuật canh tác trên đất dốc."]],
            [9,'C',"Biện pháp cải tạo đất nông nghiệp ở đồng bằng là",["làm ruộng bậc thang.","đào hố vảy cá.","bón phân thích hợp.","trồng cây theo băng."]],
            [10,'A',"Giải pháp quan trọng nhất để sử dụng hiệu quả đất nông nghiệp ở vùng đồng bằng nước ta là",["đẩy mạnh thâm canh, tăng vụ.","khai hoang mở rộng diện tích.","cải tạo đất bạc màu, đất mặn.","chuyển đổi cơ cấu cây trồng."]],
            [11,'D',"Để bảo vệ tài nguyên đất nông nghiệp ở các đồng bằng của nước ta cần",["áp dụng biện pháp nông lâm kết hợp.","ngăn chặn nạn du canh, du cư.","thực hiện kĩ thuật canh tác trên đất dốc.","chống suy thoái và ô nhiễm đất."]],
            [12,'A',"Biện pháp chủ yếu trong bảo vệ đa dạng sinh học ở nước ta là",["mở rộng hệ thống vườn quốc gia và các khu bảo tồn.","mở rộng diện tích, nâng cao chất lượng rừng sản xuất.","tăng cường trồng rừng, phủ xanh đất trống đồi núi trọc.","giao quyền sử dụng đất và bảo vệ rừng cho người dân."]],
            [13,'B',"Phải đặt vấn đề sử dụng hợp lí và bảo vệ tài nguyên thiên nhiên vì",["thiên tai, bão lũ, hạn hán thường xuyên xảy ra.","đảm bảo tốt nhất cho sự phát triển bền vững.","dân số tăng nhanh, đời sống xã hội nâng cao.","khoa học kĩ thuật ngày càng có nhiều tiến bộ."]],
            [14,'D',"Quy định việc khai thác tài nguyên sinh vật nhằm mục đích chủ yếu nào sau đây?",["Phục vụ du lịch, xuất khẩu các sinh vật có giá trị.","Mang lại giá trị kinh tế cao trong việc khai thác.","Tránh ảnh hưởng đến môi trường sống của sinh vật.","Đảm bảo sử dụng lâu dài các nguồn lợi sinh vật."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1 (Diện tích và tỉ lệ che phủ rừng)",
                text: "Cho bảng số liệu: **Diện tích và tỉ lệ che phủ rừng của nước ta, giai đoạn 2008 - 2021**\n| Năm | 2008 | 2012 | 2018 | 2021 |\n| Tổng diện tích (Nghìn ha) | 13 118,8 | 13 862,0 | 14 491,3 | 14 745,2 |\n| Tỉ lệ che phủ rừng (%) | 38,7 | 40,7 | 41,7 | 42,6 |",
                subs: {
                    a: "Diện tích rừng và tỉ lệ che phủ rừng tăng liên tục trong giai đoạn 2008 - 2021.",
                    b: "Tỉ lệ che phủ rừng có xu hướng tăng chủ yếu do sự phục hồi của rừng tự nhiên.",
                    c: "Diện tích rừng tăng lên chủ yếu do chủ trương đẩy mạnh trồng rừng của Nhà nước.",
                    d: "Biểu đồ miền là dạng biểu đồ thích hợp nhất để thể hiện diện tích và tỉ lệ che phủ rừng nước ta, giai đoạn 2008 - 2021."
                },
                ans: { a: true, b: false, c: true, d: false }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Biết tổng diện tích rừng của nước ta năm 2021 là 14,7 triệu ha, diện tích rừng tự nhiên là 10,1 triệu ha. Hãy cho biết tỉ lệ diện tích rừng tự nhiên trong tổng diện tích rừng cả nước là bao nhiêu %? *(làm tròn kết quả đến một chữ số thập phân của %)*", ans: "68,7", unit: "%", explanation: "(10,1 / 14,7) × 100% ≈ 68,7%" },
            { num: 2, text: "Cho bảng số liệu: **Diện tích rừng của nước ta giai đoạn 1943 – 2021.** *(Đơn vị: triệu ha)*\n| Năm | 1943 | 2010 | 2021 |\n| Tổng diện tích | 14,3 | 13,4 | 14,7 |\n| - Rừng tự nhiên | 14,3 | 10,3 | 10,1 |\n| - Rừng trồng | 0,0 | 3,1 | 4,6 |\nTừ năm 1943 đến năm 2021, diện tích rừng của nước ta tăng thêm bao nhiêu %? *(làm tròn kết quả đến số thập phân thứ nhất của %)*", ans: "2,8", unit: "%", explanation: "((14,7 - 14,3) / 14,3) × 100% ≈ 2,8%" }
        ]
    },
    {
        id: 5,
        title: "Dân số Việt Nam",
        mcq: [
            [1,'B',"Nguyên nhân chủ yếu làm cho tỷ suất gia tăng dân số tự nhiên nước ta giảm là",["quy mô dân số nhỏ, có ít phụ nữ sinh đẻ.","chính sách dân số kế hoạch hóa gia đình.","dân tộc ít người sinh sống khắp cả nước.","tăng cường giáo dục dân số ở nhà trường."]],
            [2,'A',"Đồng bằng nước ta tập trung dân cư đông đúc là do",["địa hình bằng phẳng, chủ yếu là trồng lúa.","Nhiều dân tộc sinh sống, diện tích rộng.","chủ yếu trồng lúa, nhiều dân tộc sinh sống.","diện tích đất rộng, có nhiều khoáng sản."]],
            [3,'A',"Dân số đông tạo ra thuận lợi chủ yếu nào sau đây?",["lao động dồi dào, thị trường tiêu thụ rộng lớn.","lao động dồi dào, chất lượng lao động tăng lên.","thị trường tiêu thụ lớn, lợi thế về thu hút đầu tư nước ngoài.","lao động trẻ, có khả năng tiếp thu nhanh khoa học kĩ thuật."]],
            [4,'A',"Thế mạnh nổi bật trong thời kì cơ cấu dân số vàng của nước ta hiện nay là",["lực lượng lao động dồi dào và trẻ.","lao động đông, nguồn dự trữ lớn.","lao động đông, trình độ ở mức cao.","lao động trẻ, trình độ ở mức cao."]],
            [5,'C',"Vùng núi và cao nguyên nước ta có dân cư thưa thớt chủ yếu là do",["nhiều khoáng sản còn dưới dạng tiềm năng, khai thác rất khó khăn.","có lịch sử khai thác lãnh thổ lâu đời hơn so với các vùng đồng bằng.","giao thông khó khăn, kinh tế chậm phát triển, trình độ dân trí thấp.","quá trình đô thị hóa diễn ra chậm, ít các thành phố lớn và đông dân."]],
            [6,'D',"Nhân tố nào sau đây quyết định tới sự phân bố dân cư nước ta?",["Điều kiện tự nhiên.","Tình trạng chuyển cư.","Lịch sử khai thác lãnh thổ.","Trình độ phát triển kinh tế."]],
            [7,'C',"Cơ cấu dân số theo nhóm tuổi của nước ta đang có sự biến đổi nhanh chóng chủ yếu do",["phát triển giáo dục và nâng cao mức sống.","quy mô dân số tăng nhanh, lao động đông.","thực hiện chính sách dân số, tăng tuổi thọ.","dân số trẻ, nguồn lao động tăng rất nhanh."]],
            [8,'D',"Tỉ suất sinh ở nông thôn nước ta vẫn còn cao là do",["nhu cầu về lao động trong sản xuất nông nghiệp rất lớn.","cuộc sống ở nông thôn không khó khăn như ở thành thị.","dân số nước ta vẫn tập trung chủ yếu ở vùng nông thôn.","quan niệm về dân số, kinh tế - xã hội phát triển chậm."]],
            [9,'B',"Gia tăng dân số nhanh hiện nay đã tạo điều kiện thuận lợi cho việc",["khai thác tối đa các tài nguyên khoáng sản.","phát triển ngành sản xuất hàng tiêu dùng.","giải quyết tốt việc làm, phát triển công nghệ.","cải thiện chất lượng cuộc sống người dân."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1 (Bảng quy mô và tỉ lệ GTDS 1999 - 2021)",
                text: "Cho bảng số liệu:\n**Quy mô dân số và tỉ lệ gia tăng dân số ở nước ta giai đoạn 1999 - 2021**\n| Năm | 1999 | 2009 | 2019 | 2021 |\n| Quy mô dân số (triệu người) | 76,5 | 86,0 | 96,5 | 98,5 |\n| Tỉ lệ gia tăng dân số (%) | 1,51 | 1,06 | 1,15 | 0,94 |",
                subs: {
                    a: "Quy mô dân số nước ta giảm liên tục qua các năm.",
                    b: "Tỉ lệ gia tăng dân số thấp nhất năm 2021.",
                    c: "Tỉ lệ gia tăng dân số giảm, quy mô DS tăng do dân số đông, số người trong độ tuổi sinh đẻ ít.",
                    d: "Biểu đồ kết hợp là dạng biểu đồ thích hợp nhất thể hiện quy mô dân số và tỉ lệ gia tăng dân số nước ta giai đoạn 1999 - 2021."
                },
                ans: { a: false, b: true, c: false, d: true }, notes: {}
            },
            {
                num: 2, label: "Câu 2 (Tỉ lệ tăng DS trung bình 2022)",
                text: "Cho bảng số liệu:\n**Tỉ lệ tăng dân số trung bình của một số vùng nước ta năm 2022.** *(Đơn vị: %)*\n| Tiêu chí \\ Vùng | Tây Nguyên | ĐBSH | TDMNPB |\n| Tỉ lệ gia tăng dân số trung bình | 0,97 | 1,00 | 0,76 |",
                subs: {
                    a: "Tỉ lệ tăng dân số trung bình của các vùng không đồng đều.",
                    b: "Trung du miền núi Bắc Bộ có tỉ lệ gia tăng dân số trung bình thấp.",
                    c: "Tỉ lệ gia tăng dân số trung bình của Đồng bằng sông Hồng nhỏ hơn Tây Nguyên.",
                    d: "Tỉ lệ GTDS trung bình của các vùng ảnh hưởng chủ yếu của tỉ suất gia tăng cơ học."
                },
                ans: { a: true, b: true, c: false, d: false }, notes: {}
            },
            {
                num: 3, label: "Câu 3 (Số dân và tỉ lệ GTDS tự nhiên 2015 - 2021)",
                text: "Cho bảng số liệu:\n**Số dân và tỉ lệ gia tăng dân số tự nhiên của nước ta, giai đoạn 2015 - 2021**\n| Năm | 2015 | 2017 | 2018 | 2019 | 2020 | 2021 |\n| Dân số (triệu người) | 91,71 | 93,67 | 94,67 | 96,48 | 97,58 | 98,51 |\n| Tỉ lệ gia tăng dân số (%) | 1,12 | 1,11 | 1,17 | 1,15 | 1,14 | 0,95 |",
                subs: {
                    a: "DS của nước ta tăng liên tục qua các năm, nhưng tỉ lệ GTDS lại có xu hướng giảm.",
                    b: "Mặc dù gia tăng DS tự nhiên giảm nhưng dân số vẫn tăng do qui mô DS nước ta lớn.",
                    c: "Tỉ lệ gia tăng DS tự nhiên giảm do thực hiện tốt chính sách DS, nền kinh tế phát triển.",
                    d: "Biểu đồ đường là dạng biểu đồ thích hợp nhất để thể hiện số dân và tỉ lệ gia tăng dân số tự nhiên của nước ta, giai đoạn 2015 - 2021."
                },
                ans: { a: true, b: true, c: true, d: false }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Biết diện tích tự nhiên của Việt Nam là 331 212 km², số dân năm 2022 là 99,47 triệu người (niên giám thống kê năm 2022). Vậy mật độ dân số nước ta năm 2022 là bao nhiêu người/km²? *(làm tròn kết quả đến hàng đơn vị)*", ans: "300", unit: "người/km²", explanation: "99.470.000 / 331.212 ≈ 300 người/km²" },
            { num: 2, text: "Năm 2021, dân số thành thị của nước ta là 36,6 triệu người và dân số nông thôn là 61,9 triệu người. Vậy tỉ lệ dân nông thôn của nước ta năm 2021 là bao nhiêu phần trăm? *(làm tròn kết quả đến một chữ số thập phân của %)*", ans: "62,8", unit: "%", explanation: "61,9 / (36,6 + 61,9) × 100% ≈ 62,8%" },
            { num: 3, text: "Cho bảng số liệu:\n**Tỉ lệ sinh và tỉ lệ tử của nước ta, giai đoạn 2010 – 2022.** *(Đơn vị: ‰)*\n| Năm | 2010 | 2015 | 2019 | 2020 | 2021 | 2022 |\n| Tỉ lệ sinh | 17,1 | 16,2 | 16,3 | 16,3 | 15,7 | 15,2 |\n| Tỉ lệ tử | 6,8 | 6,8 | 6,3 | 6,06 | 6,4 | 6,1 |\nCho biết tỉ lệ sinh của nước ta năm 2022 giảm đi bao nhiêu ‰ so với năm 2010? *(làm tròn kết quả đến 1 chữ số thập phân)*", ans: "1,9", unit: "‰", explanation: "17,1 - 15,2 = 1,9‰" }
        ]
    },
    {
        id: 6,
        title: "Lao động và việc làm",
        mcq: [
            [1,'B',"Biện pháp chủ yếu để giải quyết tình trạng thiếu việc làm ở nước ta hiện nay là",["tập trung thâm canh tăng vụ.","đa dạng hóa các hoạt động kinh tế.","tập trung lao động vào đô thị.","phát triển các ngành trình độ cao."]],
            [2,'D',"Biện pháp chủ yếu để giải quyết tình trạng thất nghiệp ở thành thị nước ta hiện nay là",["xây dựng các nhà máy công nghiệp quy mô lớn.","hợp tác lao động quốc tế để xuất khẩu lao động.","phân bố lại lực lượng lao động trên quy mô cả nước.","đẩy mạnh phát triển công nghiệp và dịch vụ ở đô thị."]],
            [3,'A',"Để sử dụng có hiệu quả quỹ thời gian lao động dư thừa ở nông thôn, biện pháp tốt nhất là",["khôi phục nghề truyền thống.","tiến hành thâm canh, tăng vụ.","phát triển kinh tế hộ gia đình.","khai hoang mở rộng diện tích."]],
            [4,'A',"Vấn đề việc làm ở nước ta ngày càng được giải quyết tốt hơn chủ yếu do",["đa dạng các hoạt động kinh tế.","phân bố lại dân cư và lao động.","chất lượng lao động tăng nhanh.","thu hút vốn đầu tư nước ngoài."]],
            [5,'A',"Tỉ lệ lao động thành thị nước ta hiện nay tăng lên chủ yếu do",["đẩy mạnh công nghiệp hóa, mở rộng đô thị.","mật độ dân số cao, lao động trẻ đông đảo.","xây dựng khu chế xuất, thu hút vốn đầu tư.","phát triển hoạt động dịch vụ, hiện đại hóa."]],
            [6,'C',"Tình trạng thiếu việc làm ở khu vực nông thôn nước ta vẫn còn gay gắt do nguyên nhân chủ yếu nào đây?",["Lao động có kĩ thuật cao chiếm tỉ lệ thấp.","Tình trạng di cư từ nông thôn ra thành thị.","Sản xuất nông nghiệp mang tính mùa vụ cao.","Sản xuất nông nghiệp mang tính tự túc, tự cấp."]],
            [7,'C',"Tỉ trọng lao động trong khu vực có vốn đầu tư nước ngoài tăng nhanh chủ yếu do",["tình hình phát triển kinh tế trong nước.","quá trình đô thị hóa, công nghiệp hóa.","xu hướng mở cửa, hội nhập quốc tế.","phát triển các ngành nghề truyền thống."]],
            [8,'D',"Lao động nước ta hiện nay",["tăng nhanh, chủ yếu có trình độ kĩ thuật cao.","tương đối đông, tập trung chủ yếu ở thành thị.","đông đảo, chủ yếu làm việc ở khu vực dịch vụ.","trẻ, chủ yếu làm việc ở khu vực ngoài Nhà nước."]],
            [9,'B',"Việc mở rộng, đa dạng hóa các loại hình đào tạo, các ngành nghề nhằm mục đích",["thu hút đầu tư, đẩy mạnh hợp tác quốc tế về xuất khẩu lao động.","để người lao động tự tạo hoặc tìm kiếm việc làm thuận lợi hơn.","đẩy mạnh chuyển dịch cơ cấu dân số nông thôn và thành thị.","thực hiện kế hoạch hóa gia đình, kiềm chế tốc độ tăng dân số."]],
            [10,'C',"Nguyên nhân dẫn tới sự chuyển biến cơ cấu lao động trong các ngành kinh tế ở nước ta hiện nay còn chậm là",["dịch vụ có sự tăng trưởng thất thường.","công nghiệp - xây dựng chưa phát triển.","nông nghiệp vẫn còn là ngành kinh tế quan trọng.","tốc độ tăng dân số chưa phù hợp với nền kinh tế."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1 (Trình độ CMKT)",
                text: "Cho bảng số liệu:\n**Cơ cấu lao động có việc làm phân theo trình độ chuyên môn kĩ thuật của nước ta năm 2010 và năm 2021.** *(Đơn vị: %)*\n| Trình độ chuyên môn kĩ thuật | 2010 | 2021 |\n| Đã qua đào tạo | 14,6 | 26,2 |\n| Chưa qua đào tạo | 85,4 | 73,8 |",
                subs: {
                    a: "Tỉ lệ lao động có việc làm đã qua đào tạo có xu hướng giảm.",
                    b: "Tỉ lệ lao động có việc làm chưa qua đào tạo có xu hướng tăng.",
                    c: "Chất lượng lao động ngày càng tăng phù hợp với yêu cầu hiện đại hóa đất nước.",
                    d: "Lao động chưa qua đào tạo chiếm tỉ lệ lớn do nước ta có xuất phát điểm nền kinh tế thấp."
                },
                ans: { a: false, b: false, c: true, d: true }, notes: {}
            },
            {
                num: 2, label: "Câu 2 (Thành thị - Nông thôn 2000 - 2021)",
                text: "Cho bảng số liệu:\n**Cơ cấu lao động từ 15 tuổi trở lên đang làm việc hàng năm, phân theo thành thị và nông thôn của nước ta, giai đoạn 2000 – 2021.** *(Đơn vị: %)*\n| Khu vực | 2000 | 2010 | 2015 | 2021 |\n| Nông thôn | 76,9 | 71,7 | 68,8 | 63,3 |\n| Thành thị | 23,1 | 28,3 | 31,2 | 36,7 |",
                subs: {
                    a: "Tỉ trọng lao động khu vực nông thôn nhỏ nhưng ngày càng tăng.",
                    b: "Tỉ trọng lao động khu vực thành thị nhỏ nhưng ngày càng tăng.",
                    c: "Cơ cấu lao động không đều gây khó khăn cho giải quyết việc làm và nâng cao thu nhập cho người lao động.",
                    d: "Biểu đồ kết hợp là dạng biểu đồ thích hợp nhất để thể hiện cơ cấu lao động từ 15 tuổi trở lên đang làm việc hàng năm, phân theo thành thị và nông thôn của nước ta, giai đoạn 2000 – 2021."
                },
                ans: { a: false, b: true, c: true, d: false }, notes: {}
            },
            {
                num: 3, label: "Câu 3 (Thành thị - Nông thôn 2000 - 2021)",
                text: "Cho bảng số liệu:\n**Cơ cấu lao động từ 15 tuổi trở lên đang làm việc phân theo thành thị và nông thôn của nước ta, giai đoạn 2000 - 2021.** *(Đơn vị: %)*\n| Khu vực | 2000 | 2010 | 2015 | 2021 |\n| Nông thôn | 76,9 | 71,7 | 68,8 | 63,3 |\n| Thành thị | 23,1 | 28,3 | 31,2 | 36,7 |",
                subs: {
                    a: "Tỷ trọng lao động khu vực nông thôn tăng liên tục.",
                    b: "Tỷ trọng lao động khu vực thành thị tăng nhưng chiếm tỉ trọng nhỏ.",
                    c: "Tỷ trọng khu vực thành thị tăng nhanh do quá trình công nghiệp hoá, hiện đại hoá.",
                    d: "Biểu đồ đường là dạng biểu đồ thích hợp nhất để thể hiện cơ cấu lao động từ 15 tuổi trở lên đang làm việc phân theo thành thị và nông thôn của nước ta, giai đoạn 2000 - 2021."
                },
                ans: { a: false, b: true, c: true, d: false }, notes: {}
            },
            {
                num: 4, label: "Câu 4 (Khu vực kinh tế 2020 - 2021)",
                text: "Cho bảng số liệu:\n**Cơ cấu sử dụng lao động phân theo khu vực kinh tế nước ta năm 2020 và 2021** *(Đơn vị: %)*\n| Năm | 2020 | 2021 |\n| Nông - lâm - thủy sản | 33,06 | 29,06 |\n| Công nghiệp - xây dựng | 29,84 | 32,1 |\n| Dịch vụ | 37,1 | 38,84 |",
                subs: {
                    a: "Tỷ trọng lao động làm việc trong khu vực nông - lâm - thủy sản của nước ta luôn cao nhất.",
                    b: "Tỷ trọng lao động CN-XD tăng nhiều và nhanh hơn tỉ lệ lao động dịch vụ.",
                    c: "Cơ cấu sử dụng lao động của nước ta đang có sự thay đổi theo hướng tích cực.",
                    d: "Biểu đồ tròn là dạng biểu đồ thích hợp nhất để thể hiện cơ cấu sử dụng lao động phân theo khu vực kinh tế nước ta năm 2020 và 2021."
                },
                ans: { a: false, b: true, c: true, d: true }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Cho bảng số liệu:\n**Lực lượng lao động và tổng số dân của nước ta giai đoạn 2010 – 2021.** *(Đv: triệu người)*\n| Năm | 2010 | 2015 | 2021 |\n| Lực lượng lao động | 50,4 | 54,3 | 50,6 |\n| Tổng số dân | 87,1 | 92,2 | 98,5 |\nHãy cho biết, tỉ lệ lao động của nước ta so với tổng dân số năm 2021 là bao nhiêu %? *(làm tròn đến 1 chữ số thập phân của %)*", ans: "51,4", unit: "%", explanation: "(50,6 / 98,5) × 100% ≈ 51,4%" },
            { num: 2, text: "Cho bảng số liệu:\n**Lao động từ 15 tuổi trở lên phân theo thành thị và nông thôn của nước ta, giai đoạn 2015 – 2021.** *(Đơn vị: Nghìn người)*\n| Năm | 2015 | 2017 | 2020 | 2021 |\n| Thành thị | 16913,8 | 17416,1 | 18171,93 | 18535 |\n| Nông thôn | 37352,2 | 37403,5 | 36671,01 | 32025,5 |\nCho biết tỉ lệ lao động từ 15 tuổi trở lên năm 2021 ở nông thôn nhiều hơn ở thành thị nước ta bao nhiêu %? *(làm tròn kết quả đến 1 chữ số thập phân của %)*", ans: "26,7", unit: "%", explanation: "Tổng LĐ năm 2021 là 50.560,5 nghìn người. Tỉ lệ nông thôn (63,34%) - thành thị (36,66%) ≈ 26,7%" }
        ]
    },
    {
        id: 7,
        title: "Đô thị hóa",
        mcq: [
            [1,'B',"Tỉ lệ dân thành thị nước ta còn thấp cho thấy",["nông nghiệp phát triển mạnh mẽ.","đô thị hóa chưa phát triển mạnh.","điều kiện sống ở nông thôn khá cao.","điều kiện sống ở thành thị khá cao."]],
            [2,'A',"Đô thị nào sau đây được hình thành sớm nhất ở nước ta?",["Cổ Loa.","Thăng Long.","Phú Xuân.","Hội An."]],
            [3,'B',"Nước ta có bao nhiêu thành phố trực thuộc Trung ương?",["8.","6.","7.","9."]],
            [4,'B',"Nhận xét nào sau đây đúng với đặc điểm đô thị hóa nước ta?",["Đô thị hóa diễn ra nhanh.","Phân bố đô thị không đều.","Trình độ đô thị hóa cao.","Dân thành thị chiếm tỉ lệ cao."]],
            [5,'B',"Phát biểu nào sau đây đúng với đặc điểm đô thị hóa ở nước ta?",["Phân bố đô thị đều theo vùng.","Tỉ lệ dân thành thị tăng lên.","Hạn chế lối sống thành thị.","Không có các chuỗi đô thị."]],
            [6,'C',"Phát biểu nào sau đây đúng với đô thị hóa ở nước ta hiện nay?",["Tỉ lệ dân thành thị không thay đổi.","Số đô thị giống nhau ở các vùng.","Số dân ở đô thị nhỏ hơn nông thôn.","Trình độ đô thị hóa còn rất thấp."]],
            [7,'A',"Tỉ lệ dân thành thị của nước ta còn thấp, nguyên nhân chính là do",["Quá trình công nghiệp hóa còn chậm.","Nước ta không có nhiều thành phố lớn.","Trình độ phát triển công nghiệp của nước ta chưa cao.","Dân ta thích sống ở nông thôn hơn vì mức sống thấp."]],
            [8,'C',"Các đô thị nước ta hiện nay",["có số dân nhỏ và mật độ dân cư thấp.","chỉ duy nhất phát triển công nghiệp.","là thị trường tiêu thụ hàng hóa rộng.","đều là các trung tâm du lịch khá lớn."]],
            [9,'D',"Các đô thị ở nước ta hiện nay",["có hệ thống giao thông rất hiện đại.","có tổng số dân lớn hơn ở nông thôn.","đều là các trung tâm du lịch lớn.","tập trung nhiều lao động có kĩ thuật."]],
            [10,'B',"Tỉ lệ dân thành thị nước ta tăng trong những năm gần đây chủ yếu do",["cơ sở hạ tầng đô thị phát triển.","quá trình công nghiệp hóa.","gia tăng dân số tự nhiên ở thành thị cao.","di dân từ nông thôn ra thành thị."]],
            [11,'D',"Để giảm thiểu ảnh hưởng tiêu cực của đô thị hóa, nước ta cần",["giảm bớt tốc độ đô thị hóa.","hạn chế di dân ra thành thị.","mở rộng lối sống nông thôn.","gắn liền với công nghiệp hóa."]],
            [12,'A',"Tác động tích cực của đô thị hóa đến chuyển dịch cơ cấu kinh tế ở nước ta là",["thúc đẩy công nghiệp và dịch vụ phát triển.","làm thay đổi sự phân bố dân cư và lao động.","tăng nhanh cả về số lượng và quy mô đô thị.","tạo nhiều việc làm và thu nhập cho nhân dân."]],
            [13,'C',"Nguyên nhân chủ yếu dẫn đến sự phân bố **không** đều của mạng lưới đô thị của nước ta là",["quy mô dân số và trình độ phát triển nông nghiệp.","điều kiện CSHT và CSVC kinh tế.","trình độ phát triển kinh tế và tính chất nền kinh tế.","quá trình CNH và phát triển nền kinh tế."]],
            [14,'D',"Giải pháp chủ yếu để đẩy nhanh quá trình đô thị hóa ở nước ta là",["phát triển giao thông vận tải và dịch vụ hạ tầng đô thị.","phát triển các hoạt động phi nông nghiệp ở nông thôn.","tăng số lượng và mở rộng địa giới hành chính các đô thị.","chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hóa."]],
            [15,'D',"Các đô thị lớn ở nước ta có sức hút đối với dân cư nông thôn chủ yếu do",["nhiều tài nguyên thiên nhiên, đông dân.","cơ sở vật chất tốt, môi trường ít ô nhiễm.","mức sống cao, nghề thủ công phát triển.","ngành nghề đa dạng, thu nhập cao hơn."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1",
                text: "Cho thông tin sau:\n> \"Tăng trưởng kinh tế đô thị trong những năm gần đây đều trên 10% cao gấp 1,5 - 2 lần so với mặt bằng chung của cả nước. Các đô thị đóng góp quan trọng trong việc giải quyết việc làm, tăng phúc lợi xã hội, tạo đột phá đối với việc thu hút đầu tư, phát triển khoa học - công nghệ, kinh tế khu vực đô thị đóng góp khoảng 70% GDP cả nước. Tuy nhiên, làm thế nào để tăng trưởng đô thị mà không gây sức ép tới tài nguyên, cơ sở hạ tầng và dịch vụ... vẫn là câu hỏi lớn chưa có lời giải đáp.\"",
                subs: {
                    a: "Các đô thị đã góp phần quan trọng vào tăng trưởng kinh tế và chuyển dịch CCKT của đất nước.",
                    b: "Lối sống đô thị đang làm cho các vùng nông thôn thay đổi theo chiều hướng xấu, chất lượng cuộc sống sa sút...",
                    c: "Các đô thị cũng đang đóng góp quan trọng vào vấn đề an sinh xã hội.",
                    d: "Đô thị phát triển nhanh, phân tán sẽ làm cho việc sử dụng đất đai không hợp lí, hạn chế cơ hội của thế hệ tương lai."
                },
                ans: { a: true, b: false, c: true, d: true }, notes: {}
            },
            {
                num: 2, label: "Câu 2",
                text: "Cho thông tin sau:\n> Năm 2021, tỉ lệ dân thành thị nước ta là 37,1%. Kinh tế phát triển, nhiều đô thị được đầu tư, qui hoạch đồng bộ về cơ sở hạ tầng làm xuất hiện ngày càng nhiều đô thị hiện đại, đô thị thông minh. HN, Tp HCM trở thành cực tăng trưởng kinh tế và trung tâm đổi mới sáng tạo của cả nước.",
                subs: {
                    a: "Tỉ lệ dân thành thị nước ta có xu hướng tăng nhưng còn thấp so với các nước trong khu vực.",
                    b: "Quá trình ĐTH nhanh là nguyên nhân khiến tỉ lệ dân thành thị nước ta có xu hướng tăng lên.",
                    c: "Tỉ lệ dân thành thị có sự khác nhau giữa các khu vực trong cả nước chủ yếu do trình độ công nghiệp hóa khác nhau.",
                    d: "Quá trình di dân từ nông thôn vào đô thị nhanh nên các đô thị có khả năng tăng trưởng kinh tế và kinh tế phát triển nhanh."
                },
                ans: { a: true, b: true, c: true, d: false }, notes: {}
            },
            {
                num: 3, label: "Câu 3",
                text: "Cho thông tin sau:\n> Đô thị hóa là động lực phát triển kinh tế của cả nước và các địa phương. Năm 2021, mặc dù chỉ chiếm 36,2% số lao động đang làm việc của cả nước nhưng đô thị đóng góp tới 70% GDP, là nguồn thu chủ yếu cho ngân sách. Trình độ đô thị hóa càng cao, tỉ lệ lao động đô thị càng lớn thì đóng góp cho GDP càng nhiều, thúc đẩy tăng trưởng kinh tế nhanh.",
                subs: {
                    a: "Các đô thị nước ta tập trung lực lượng lao động có trình độ cao nên có khả năng tạo ra năng suất lao động lớn.",
                    b: "Các đô thị có khả năng tạo ra khối lượng việc làm lớn cho người lao động, nâng cao chất lượng cuộc sống cho nhân dân.",
                    c: "Để khắc phục những hậu quả về mặt môi trường - xã hội do dân số tập trung đông ở các đô thị gây ra cần phát triển mạnh mẽ các đô thị có qui mô lớn.",
                    d: "Cơ cấu lao động theo khu vực kinh tế ở các đô thị nước ta có sự chuyển dịch chủ yếu do nguồn lao động đông, chất lượng nâng lên."
                },
                ans: { a: true, b: true, c: false, d: false }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Năm 2021, quy mô dân số nước ta là 98,5 triệu người; tỉ lệ dân thành thị nước ta là 37,1% (niên giám thống kê năm 2022). Vậy số dân thành thị nước ta năm 2021 là bao nhiêu triệu người? *(làm tròn kết quả đến một chữ số thập phân)*", ans: "36,5", unit: "triệu người", explanation: "98,5 × 37,1% ≈ 36,5 triệu người" },
            { num: 2, text: "Cho bảng số liệu:\n**Dân số phân theo thành thị và nông thôn của nước ta, giai đoạn 2010 – 2021** *(Đơn vị: Nghìn người)*\n| Năm | 2010 | 2013 | 2016 | 2021 |\n| Tổng số | 87067,3 | 90191,4 | 93250,7 | 98506,2 |\n| Dân số thành thị | 26460,5 | 28865,1 | 31397,0 | 36564,7 |\n| Dân số nông thôn | 60606,8 | 61326,3 | 61853,7 | 61941,5 |\nCho biết số dân thành thị của nước ta năm 2021 tăng lên thêm bao nhiêu % so với năm 2010? *(làm tròn đến 1 số thập phân của %)*", ans: "38,2", unit: "%", explanation: "((36.564,7 - 26.460,5) / 26.460,5) × 100% ≈ 38,2%" },
            { num: 3, text: "Cho bảng số liệu:\n**Tổng số dân và số dân thành thị của nước ta, giai đoạn 2018 – 2021.** *(Đơn vị: Nghìn người)*\n| Năm | 2018 | 2019 | 2020 | 2021 |\n| Tổng số dân | 95385,2 | 96484,0 | 97582,7 | 98506,2 |\n| Số dân thành thị | 32636,9 | 33816,6 | 35867,2 | 36564,7 |\nCho biết tốc độ tăng trưởng số dân nông thôn của nước ta năm 2021 giảm đi bao nhiêu % so với năm 2018 (coi năm 2018 = 100%)? *(làm tròn kết quả đến 1 chữ số thập phân)*", ans: "1,3", unit: "%", explanation: "Dân nông thôn 2018: 62.748,3; 2021: 61.941,5. Tốc độ tăng trưởng 2021 đạt 98,71% ⇒ giảm 100% - 98,71% ≈ 1,3%" },
            { num: 4, text: "Cho bảng số liệu:\n**Tổng số dân và số dân thành thị của nước ta, giai đoạn 2018 – 2021.** *(Đơn vị: Nghìn người)*\n| Năm | 2018 | 2019 | 2020 | 2021 |\n| Tổng số dân | 95385,2 | 96484,0 | 97582,7 | 98506,2 |\n| Số dân thành thị | 32636,9 | 33816,6 | 35867,2 | 36564,7 |\nCho biết tỉ trọng dân thành thị của nước ta năm 2021 ít hơn tỉ lệ dân nông thôn bao nhiêu %? *(làm tròn kết quả đến 1 chữ số thập phân)*", ans: "25,8", unit: "%", explanation: "Tỉ trọng nông thôn 2021 (62,88%) - thành thị (37,12%) ≈ 25,8%" }
        ]
    },
    {
        id: 8,
        title: "Chuyển dịch cơ cấu kinh tế",
        mcq: [
            [1,'A',"Cơ cấu kinh tế theo ngành ở nước ta hiện nay chuyển dịch theo hướng",["tăng tỉ trọng các ngành công nghệ cao.","giảm tỉ trọng nhóm ngành chế biến, chế tạo.","ưu tiên ngành sử dụng nhiều tài nguyên.","đẩy mạnh hình thành các khu công nghiệp."]],
            [2,'B',"Cơ cấu kinh tế theo lãnh thổ ở nước ta hiện nay chuyển dịch theo hướng",["tăng tỉ trọng nhóm ngành chế biến, chế tạo.","phát triển các vùng kinh tế trọng điểm.","hạn chế việc mở rộng các khu chế xuất.","tăng tỉ trọng kinh tế ngoài Nhà nước."]],
            [3,'C',"Trong cơ cấu giá trị sản xuất NN, LN và thủy sản, tỉ trọng ngành thủy sản có xu hướng",["giảm.","ổn định.","tăng.","biến động."]],
            [4,'A',"Phát biểu nào sau đây đúng với chuyển dịch cơ cấu ngành kinh tế ở nước ta hiện nay?",["Đang chuyển dịch theo hướng công nghiệp hóa, hiện đại hóa.","Tốc độ chuyển dịch cơ cấu ngành trong GDP diễn ra rất nhanh.","Ưu tiên phát triển các ngành công nghiệp khai thác tài nguyên.","Đáp ứng được hoàn toàn yêu cầu phát triển của đất nước hiện nay."]],
            [5,'B',"Vai trò quan trọng của khu vực kinh tế có vốn đầu tư nước ngoài thể hiện ở",["đóng góp cao nhất trong cơ cấu GDP.","tỉ trọng tăng nhanh trong cơ cấu GDP.","giữ vai trò chủ đạo trong nền kinh tế.","tỉ trọng trong cơ cấu GDP ổn định."]],
            [6,'C',"Việc chuyển dịch cơ cấu kinh tế ở nước ta còn chậm chủ yếu do",["thiếu nguồn lao động chất lượng cao.","các nguồn vốn đầu tư chưa đáp ứng.","khai thác chưa hiệu quả các nguồn lực.","mức sống dân cư thấp, thị trường nhỏ."]],
            [7,'D',"Tỉ trọng ngành dịch vụ nước ta tăng lên trong cơ cấu kinh tế theo ngành là biểu hiện của",["sự phát triển nông nghiệp hàng hóa.","phát triển khu công nghiệp tập trung.","cơ cấu kinh tế theo thành phần đa dạng.","sự phát triển kinh tế, mức sống tăng."]],
            [8,'B',"Ý nghĩa chủ yếu của việc chuyển dịch cơ cấu ngành kinh tế nước ta là",["tăng cường hội nhập quốc tế.","thúc đẩy tăng trưởng kinh tế.","khai thác hiệu quả tài nguyên.","sử dụng hợp lí nguồn lao động."]],
            [9,'B',"Nguyên nhân nào sau đây là chủ yếu làm cho nước ta thu hút được nhiều vốn đầu tư nước ngoài?",["Vị trí thuận lợi, xu hướng toàn cầu hóa và khu vực hóa.","Có lợi thế về tài nguyên, lao động, chính sách phát triển.","Cơ sở hạ tầng được cải thiện, an ninh chính trị ổn định.","Chính sách phát triển, cơ sở vật chất kĩ thuật cải thiện."]],
            [10,'D',"Chuyển dịch cơ cấu thành phần kinh tế nước ta hiện nay",["tương ứng với quá trình hiện đại hóa.","hình thành nên khu kinh tế ven biển.","chỉ tập trung ở lĩnh vực công nghiệp.","làm gia tăng tỉ trọng kinh tế tư nhân."]],
            [11,'D',"Chuyển dịch cơ cấu kinh tế theo ngành ở nước ta hiện nay",["có tốc độ chuyển dịch rất nhanh chóng.","đáp ứng tốt yêu cầu mới đặt ra của đất nước.","có tỉ trọng ngành dịch vụ thấp, ổn định.","diễn ra giữa các ngành và trong nội bộ ngành."]],
            [12,'D',"Cơ cấu lao động theo thành phần kinh tế của nước ta thay đổi chủ yếu do",["công nghiệp hóa, đa dạng hoạt động dịch vụ.","đô thị hóa, đẩy mạnh việc hội nhập toàn cầu.","mở rộng sản xuất, thu hút đầu tư nước ngoài.","toàn cầu hóa, kinh tế chuyển sang thị trường."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1 (Bảng GDP 2012 - 2021)",
                text: "Cho bảng số liệu:\n**Tổng sản phẩm trong nước (GDP) theo giá thực tế phân theo khu vực kinh tế nước ta, giai đoạn 2012 – 2021.** *(Đơn vị: Nghìn tỷ đồng)*\n| Khu vực \\ Năm | 2012 | 2015 | 2020 | 2021 |\n| Tổng số | 4073,8 | 5191,3 | 8044,4 | 8479,7 |\n| Nông, lâm nghiệp và thủy sản | 659,9 | 751,4 | 1018 | 1065,1 |\n| Công nghiệp và xây dựng | 1460,9 | 1778,9 | 2955,8 | 3177,9 |\n| Dịch vụ | 1593,6 | 2190,4 | 3365,1 | 3494,3 |\n| Thuế sản phẩm trừ trợ cấp SP | 359,4 | 470,6 | 705,5 | 742,4 |",
                subs: {
                    a: "Tổng sản phẩm trong nước (GDP) của nước ta tăng liên tục trong giai đoạn 2012 - 2021.",
                    b: "Khu vực nông, lâm nghiệp và thủy sản luôn có giá trị nhỏ nhất và xu hướng giảm tỉ trọng.",
                    c: "Cơ cấu GDP của nước ta chuyển dịch tích cực theo hướng tăng tỉ trọng công nghiệp, dịch vụ.",
                    d: "Biểu đồ cột là dạng biểu đồ thích hợp nhất để thể hiện quy mô GDP phân theo khu vực kinh tế nước ta, giai đoạn 2012 - 2021."
                },
                ans: { a: true, b: false, c: true, d: true }, notes: { b: "Thuế sản phẩm trừ trợ cấp nhỏ nhất" }
            },
            {
                num: 2, label: "Câu 2",
                text: "Cho thông tin sau:\n> Trong mỗi nhóm ngành kinh tế, cơ cấu đang có sự chuyển dịch theo hướng tăng tỉ trọng các ngành có hiệu quả kinh tế và hàm lượng khoa học - công nghệ cao, giảm tỉ trọng của các ngành có hiệu quả thấp, sử dụng nhiều tài nguyên.",
                subs: {
                    a: "Ngành nông nghiệp có giá trị sản phẩm được nâng cao nhờ việc liên kết theo chuỗi giá trị sản xuất và tăng cường áp dụng khoa học - công nghệ.",
                    b: "Công nghiệp chú trọng ứng dụng công nghệ cao, phát triển công nghiệp hỗ trợ, tăng tỉ trọng công nghiệp chế biến, chế tạo.",
                    c: "Dịch vụ phát triển trên nền tảng công nghệ hiện đại, tăng cường chuyển đổi số, đặc biệt lĩnh vực thương mại và tài chính - ngân hàng.",
                    d: "Chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hóa, hiện đại hóa chủ yếu dựa vào sự phát triển của nông nghiệp công nghệ cao."
                },
                ans: { a: true, b: true, c: true, d: false }, notes: {}
            },
            {
                num: 3, label: "Câu 3",
                text: "Cho thông tin sau:\n> Chuyển dịch cơ cấu kinh tế theo hướng công nghiệp hoá, hiện đại hoá là quá trình chuyển đổi toàn diện nền kinh tế và đời sống xã hội, dựa chủ yếu vào sự phát triển của công nghiệp và dịch vụ trên nền tảng áp dụng khoa học - công nghệ, đổi mới sáng tạo, phù hợp với quá trình hội nhập và phát triển bền vững của đất nước.",
                subs: {
                    a: "GDP của nước ta chuyển dịch theo hướng tăng tỉ trọng của ngành dịch vụ, giảm công nghiệp, xây dựng và nông, lâm nghiệp, thủy sản.",
                    b: "Quá trình chuyển dịch cơ cấu ngành kinh tế ở nước ta diễn ra tích cực, tuy nhiên tốc độ chuyển dịch còn chậm.",
                    c: "Việc chuyển sang phát triển các ngành công nghiệp hiện đại chủ yếu giúp giải quyết nhiều việc làm, nâng cao thu nhập, nâng cao đời sống nhân dân.",
                    d: "Để đẩy mạnh quá trình chuyển dịch cơ cấu kinh tế ở nước ta hiện nay việc thu hút đầu tư nước ngoài là giải pháp chủ yếu nhất."
                },
                ans: { a: false, b: true, c: false, d: false }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Năm 2010, tỉ trọng của công nghiệp, xây dựng và dịch vụ trong cơ cấu GDP của nước ta lần lượt là 33% và 40,6%. Năm 2021, tỉ trọng đó lần lượt là 37,5% và 41,2%. Hãy cho biết tỉ trọng của công nghiệp, xây dựng tăng nhanh hơn tỉ trọng của dịch vụ bao nhiêu %? *(làm tròn kết quả đến số thập phân thứ nhất)*", ans: "3,9", unit: "%", explanation: "CN-XD tăng 4,5%, Dịch vụ tăng 0,6% ⇒ 4,5 - 0,6 = 3,9%" },
            { num: 2, text: "Cho bảng số liệu:\n**GDP của nước ta giai đoạn 2010 – 2020.** *(Đơn vị: tỉ đồng)*\n| Năm | 2010 | 2015 | 2018 | 2020 |\n| Nông nghiệp, lâm nghiệp, thủy sản | 421 253 | 489 989 | 535 022 | 565 987 |\n| Công nghiệp, xây dựng | 904 775 | 1 778 887 | 2 561 274 | 2 955 806 |\n| Dịch vụ | 1 113 126 | 2 190 376 | 2 955 777 | 3 365 060 |\nTổng GDP của nước ta năm 2020 tăng gấp bao nhiêu lần so với năm 2010? *(làm tròn kết quả đến số thập phân thứ nhất)*", ans: "2,8", unit: "lần", explanation: "Tổng GDP 2020 (6.886.853) / Tổng GDP 2010 (2.439.154) ≈ 2,8 lần" }
        ]
    },
    {
        id: 9,
        title: "Vấn đề phát triển ngành nông nghiệp",
        mcq: [
            [1,'C',"Nhân tố có tính chất quyết định đến sự phát triển nền nông nghiệp nhiệt đới của nước ta là",["địa hình đa dạng.","đất feralit.","khí hậu nhiệt đới.","nguồn nước."]],
            [2,'A',"Sản phẩm nông nghiệp của nước ta chủ yếu có nguồn gốc",["nhiệt đới.","ôn đới.","cận nhiệt.","hàn đới."]],
            [3,'D',"Ở vùng trung du và miền núi nước ta có thế mạnh phát triển hoạt động NN nào sau đây?",["Cây lâu năm và nuôi trồng thủy sản.","Cây hàng năm và nuôi trồng thủy sản.","Cây hàng năm và chăn nuôi gia súc lớn.","Cây lâu năm và chăn nuôi gia súc lớn."]],
            [4,'D',"Nguồn thức ăn cho chăn nuôi gia súc lớn ở trung du và miền núi nước ta chủ yếu dựa vào",["hoa màu lương thực.","phụ phẩm thủy sản.","thức ăn công nghiệp.","đồng cỏ tự nhiên."]],
            [5,'D',"Chăn nuôi lợn tập trung nhiều ở các đồng bằng lớn của nước ta chủ yếu là do",["thị trường tiêu thụ lớn, lao động có kinh nghiệm.","lao động có kinh nghiệm, dịch vụ thú y đảm bảo.","dịch vụ thú y đảm bảo, nguồn thức ăn phong phú.","nguồn thức ăn phong phú, thị trường tiêu thụ lớn."]],
            [6,'A',"Vùng có sản lượng lúa lớn nhất nước ta là",["Đồng bằng sông Cửu Long.","Đông Nam Bộ.","Bắc Trung Bộ.","Đồng bằng sông Hồng."]],
            [7,'A',"Trong cơ cấu giá trị SX ngành trồng trọt ở nước ta, loại cây trồng chiếm tỉ trọng cao nhất là",["cây lương thực.","cây rau đậu.","cây công nghiệp.","cây ăn quả."]],
            [8,'B',"Trong cơ cấu giá trị ngành trồng trọt ở nước ta, loại cây trồng có xu hướng tăng nhanh về tỉ trọng những năm gần đây là",["cây lương thực và cây công nghiệp.","cây rau đậu và cây công nghiệp.","cây lương thực và cây ăn quả.","cây rau đậu và cây lương thực."]],
            [9,'B',"Cây công nghiệp ở nước ta có nguồn gốc chủ yếu là",["ôn đới.","nhiệt đới.","cận nhiệt.","xích đạo."]],
            [10,'B',"Vùng chuyên canh cây cao su lớn nhất của nước ta hiện nay là",["Tây Nguyên.","Đông Nam Bộ.","Bắc Trung Bộ.","ĐBSH."]],
            [11,'C',"Vùng trồng cây ăn quả lớn nhất ở nước ta là",["Trung du và miền núi Bắc Bộ.","Đồng bằng sông Hồng.","Đồng bằng sông Cửu Long.","Bắc Trung Bộ."]],
            [12,'A',"Nguồn cung cấp thịt chủ yếu trên thị trường nước ta hiện nay là từ chăn nuôi",["lợn.","gia cầm.","trâu.","bò."]],
            [13,'C',"Hai vùng phát triển bậc nhất cả nước về chăn nuôi lợn và gia cầm là",["Đồng bằng sông Hồng và Đông Nam Bộ.","Đông Nam Bộ và Đồng bằng SCL.","Đồng bằng sông Hồng và Đồng bằng SCL.","Đồng bằng SCL và TDMNPB."]],
            [14,'C',"Biểu hiện nào sau đây chứng tỏ nông nghiệp nước ta đang phát triển theo hướng sản xuất hàng hóa?",["Người sản xuất quan tâm nhiều đến sản lượng.","Mỗi địa phương sản xuất nhiều loại sản phẩm.","Hình thành các vùng nông nghiệp chuyên môn hóa.","Phần lớn sản phẩm sản xuất ra để tiêu dùng tại chỗ."]],
            [15,'D',"Chăn nuôi lợn tập trung nhiều ở các đồng bằng lớn của nước ta chủ yếu là do",["thị trường tiêu thụ lớn, lao động có kinh nghiệm.","lao động có kinh nghiệm, dịch vụ thú y đảm bảo.","dịch vụ thú y đảm bảo, nguồn thức ăn phong phú.","nguồn thức ăn phong phú, thị trường tiêu thụ lớn."]],
            [16,'A',"Đàn trâu được nuôi nhiều ở Trung du và miền núi Bắc Bộ và Bắc Trung Bộ chủ yếu do",["điều kiện sinh thái thích hợp.","nguồn thức ăn được đảm bảo.","truyền thống chăn nuôi.","nhu cầu thị trường lớn."]],
            [17,'C',"Ý nghĩa lớn nhất của việc hình thành các vùng chuyên canh cây công nghiệp gắn với công nghiệp chế biến ở nước ta là",["khai thác tốt tiềm năng đất đai, khí hậu mỗi vùng.","giải quyết việc làm, nâng cao đời sống người dân.","tạo thêm nhiều sản phẩm hàng hóa có giá trị cao.","thúc đẩy chuyển dịch cơ cấu kinh tế theo ngành."]],
            [18,'B',"Sản xuất cây công nghiệp ở nước ta phát triển mạnh trong những năm gần đây, chủ yếu do",["giá thành thấp, ít bị cạnh tranh trên thị trường quốc tế.","mở rộng thị trường, đẩy mạnh công nghiệp chế biến.","áp dụng tiến bộ khoa học, kĩ thuật vào trong sản xuất.","Nhà nước có các chính sách hỗ trợ, ưu tiên phát triển."]],
            [19,'C',"Các cây trồng nào sau đây ở nước ta là cây công nghiệp hàng năm?",["Điều, bông.","Lạc, hồ tiêu.","Mía, đậu tương.","Chè, cà phê."]],
            [20,'B',"Các cây trồng nào sau đây ở nước ta là cây công nghiệp lâu năm?",["Dâu tằm, lạc.","Cà phê, cao su.","Bông, hồ tiêu.","Mía, đậu tương."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1 (Khu vực đồi núi)",
                text: "Cho thông tin sau:\n> Nước ta có 3/4 diện tích là đồi núi, chủ yếu là đồi núi thấp, một số vùng có các cao nguyên (TDMNPB, các cao nguyên phía tây NTB). Khu vực này có đất feralit là chủ yếu, thuận lợi cho trồng cây công nghiệp, cây ăn quả; có các đồng cỏ lớn thích hợp để phát triển chăn nuôi gia súc lớn.",
                subs: {
                    a: "Địa hình là một trong các thế mạnh tự nhiên để phát triển nông nghiệp nước ta.",
                    b: "Địa hình đồi núi với đất feralit chiếm diện tích lớn thuận lợi cho phát triển các loại cây lâu năm.",
                    c: "Chăn nuôi gia súc lớn tập trung chủ yếu ở vùng núi trên cơ sở các đồng cỏ rộng, phân bố chủ yếu ở các cao nguyên.",
                    d: "Cao su là cây công nghiệp phát triển chủ yếu trên đất đá vôi và đất xám trên phù sa cổ ở nước ta."
                },
                ans: { a: true, b: true, c: true, d: false }, notes: {}
            },
            {
                num: 2, label: "Câu 2 (Khu vực đồng bằng)",
                text: "Cho thông tin sau:\n> Khu vực đồng bằng chiếm 1/4 diện tích với đồng bằng châu thổ sông Hồng, sông Cửu Long và các đồng bằng ven biển. Đất ở các đồng bằng châu thổ chủ yếu là đất phù sa có độ phì cao, màu mỡ, thích hợp cho việc trồng cây lương thực, thực phẩm, tạo thuận lợi cho chăn nuôi lợn và gia cầm.",
                subs: {
                    a: "ĐBSCL và đồng bằng sông Hồng là hai vùng trọng điểm lương thực thực phẩm lớn của nước ta.",
                    b: "Đất đai màu mỡ, địa hình bằng phẳng là điều kiện chủ yếu nhất cho các đồng bằng phát triển nông nghiệp hữu cơ.",
                    c: "Các đồng bằng là nơi tập trung đàn gia súc nhỏ và gia cầm qui mô lớn do thị trường rộng, nguồn thức ăn dồi dào.",
                    d: "ĐBSCL là vùng có qui mô đàn vịt lớn nhất cả nước do diện tích mặt nước lớn, khí hậu thuận lợi."
                },
                ans: { a: true, b: false, c: true, d: true }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Cho bảng số liệu:\n**Diện tích và sản lượng lúa đông xuân của nước ta, giai đoạn 2010 - 2022**\n| Năm | 2010 | 2015 | 2020 | 2022 |\n| Diện tích (nghìn ha) | 3 085,9 | 3 168,0 | 3 024,0 | 2 992,3 |\n| Sản lượng (nghìn tấn) | 19 216,6 | 21 091,7 | 19 874,4 | 19 976,0 |\nCho biết năng suất lúa đông xuân của nước ta năm 2022 tăng lên bao nhiêu tạ/ha so với năm 2010? *(làm tròn kết quả đến 1 chữ số thập phân)*", ans: "4,5", unit: "tạ/ha", explanation: "Năng suất 2022 (66,76 tạ/ha) - Năng suất 2010 (62,27 tạ/ha) ≈ 4,5 tạ/ha" },
            { num: 2, text: "Cho bảng số liệu:\n**Diện tích và sản lượng lúa ở các vùng của nước ta, năm 2021**\n| Vùng | Diện tích (nghìn ha) | Sản lượng (nghìn tấn) |\n| Đồng bằng sông Hồng | 970,3 | 6020,4 |\n| Trung du và miền núi Bắc Bộ | 662,2 | 3426,5 |\n| Bắc Trung Bộ và Duyên hải Miền Trung | 1198,7 | 7200,2 |\n| Tây Nguyên | 250,2 | 1466,3 |\n| Đông Nam Bộ | 258,9 | 1411,8 |\n| Đồng bằng sông Cửu Long | 3898,6 | 24327,3 |\nCho biết năng suất lúa của Đồng bằng sông Cửu Long gấp bao nhiêu lần Trung du và miền núi Bắc Bộ? *(làm tròn kết quả đến 1 chữ số thập phân)*", ans: "1,2", unit: "lần", explanation: "Năng suất ĐBSCL (62,40 tạ/ha) / Năng suất TDMNPB (51,74 tạ/ha) ≈ 1,2 lần" }
        ]
    },
    {
        id: 10,
        title: "Vấn đề phát triển ngành lâm nghiệp và thủy sản",
        mcq: [
            [1,'A',"Nuôi trồng thủy sản ở nước ta hiện nay",["đa dạng về đối tượng nuôi.","hoàn toàn nuôi công nghiệp.","sản lượng có xu hướng giảm.","tập trung ở các hồ thủy điện."]],
            [2,'C',"Khai thác thủy sản ở nước ta hiện nay",["chỉ tập trung ở các sông lớn.","sản lượng lớn hơn nuôi trồng.","đang đẩy mạnh đánh bắt xa bờ.","chưa cải tiến về phương tiện."]],
            [3,'D',"Biện pháp quan trọng nhất để bảo vệ tài nguyên rừng ở nước ta hiện nay là",["hạn chế tình trạng du cư.","trồng rừng trên đất trống, đồi trọc.","triển khai Luật Lâm nghiệp.","giao quyền sử dụng, bảo vệ rừng."]],
            [4,'D',"Vùng nào sau đây có sản lượng thủy sản nuôi trồng lớn nhất nước ta?",["Duyên hải Nam Trung Bộ.","Đông Nam Bộ.","Đồng bằng sông Hồng.","Đồng bằng sông Cửu Long."]],
            [5,'A',"Vùng nào sau đây có nhiều điều kiện thuận lợi nhất để nuôi trồng thủy sản?",["Đồng bằng sông Cửu Long.","Bắc Trung Bộ.","Duyên hải Nam Trung Bộ.","Trung du miền núi Bắc Bộ."]],
            [6,'D',"Điều kiện tự nhiên thuận lợi cho việc phát triển nuôi trồng thủy sản ở nước ta là",["đường bờ biển dài, nhiều ngư trường.","nhiều sông suối, chế độ nước theo mùa.","có nhiều hồ thủy điện, nhiều thác ghềnh.","nhiều sông, ao hồ, bãi triều, vũng, vịnh."]],
            [7,'C',"Nuôi trồng thủy sản nước lợ của nước ta phát triển thuận lợi ở những nơi nào sau đây?",["Hồ thủy lợi, ruộng lúa ở các đồng bằng.","Sông ngòi, hồ, vùng trũng ở đồng bằng.","Bãi triều, đầm phá, dải rừng ngập mặn.","Vũng, vịnh và vùng biển ven các đảo."]],
            [8,'D',"Điều kiện nào sau đây thuận lợi cho nước ta phát triển đánh bắt thủy sản?",["Nhiều cửa sông, đầm phá.","Sông ngòi, ao hồ dày đặc.","Đồng bằng có nhiều ô trũng.","Biển có nhiều ngư trường lớn."]],
            [9,'B',"Điều kiện thuận lợi nhất cho nuôi trồng thủy sản nước ngọt ở nước ta là có",["diện tích mặt nước lớn ở các đồng ruộng.","nhiều sông suối, kênh rạch, ao hồ.","nhiều đầm phá và các cửa sông rộng lớn.","nhiều bãi triều, ô trũng ngập nước."]],
            [10,'D',"Tài nguyên sinh vật dưới nước, đặc biệt là nguồn hải sản ven bờ của nước ta bị giảm sút rõ rệt chủ yếu do",["mở rộng phạm vi, ngư trường đánh bắt xa bờ.","diện tích rừng ngập mặn ngày càng bị thu hẹp.","biến đổi khí hậu và tình trạng xâm nhập mặn.","khai thác quá mức, ô nhiễm môi trường nước."]],
            [11,'D',"Khó khăn lớn nhất làm gián đoạn thời gian khai thác hải sản ở nước ta?",["Nguồn lợi thủy sản bị suy giảm.","Địa hình bờ biển rất phức tạp.","Môi trường ven biển bị suy thoái.","Có nhiều bão và gió mùa Đông Bắc."]],
            [12,'D',"Điều kiện thuận lợi nhất cho nuôi trồng thủy sản nước mặn ở nước ta là có",["sông suối, kênh rạch và ao hồ dày đặc.","diện tích mặt nước lớn ở các đồng ruộng.","nhiều bãi triều, đầm phá và cửa sông.","nhiều vũng, vịnh và vùng biển ven các đảo."]],
            [13,'B',"Diện tích rừng ngập mặn của nước ta ngày càng bị suy giảm chủ yếu là do",["phá rừng để mở rộng diện tích đất trồng trọt.","phá rừng để mở rộng diện tích nuôi trồng thủy sản.","phá rừng để khai thác gỗ, củi và lâm sản khác.","ô nhiễm môi trường đất và nước rừng ngập mặn."]],
            [14,'B',"Ý nghĩa lớn nhất về mặt sinh thái của các hoạt động lâm nghiệp ở nước ta là",["tạo việc làm, tăng thu nhập cho nhân dân.","bảo vệ môi trường, phòng chống thiên tai.","cung cấp nguyên liệu cho công nghiệp giấy.","cung cấp nguồn hàng xuất khẩu quan trọng."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1 (Đường bờ biển)",
                text: "Cho thông tin sau:\n> Với 3260 km đường bờ biển trải dài từ Bắc vào Nam, Việt Nam không chỉ có nhiều vịnh, biển đẹp xứng tầm thế giới, mà còn có nguồn hải sản phong phú về chủng loại.",
                subs: {
                    a: "Vùng biển rộng, đường bờ biển dài là điều kiện thuận lợi để nước ta phát triển cả khai thác và nuôi trồng thủy sản.",
                    b: "Tài nguyên hải sản phong phú, năng suất cao nên mỗi năm nước ta đánh bắt được không dưới chục triệu tấn hải sản.",
                    c: "Sản lượng thủy sản lớn là nguồn hàng XK quan trọng của nước ta, mang lại giá trị kinh tế cao.",
                    d: "Nhiều loại hải sản có giá trị kinh tế đang được nước ta đẩy mạnh khai thác chủ yếu nhằm đáp ứng nhu cầu của thị trường trong nước."
                },
                ans: { a: true, b: false, c: true, d: false }, notes: {}
            },
            {
                num: 2, label: "Câu 2 (Thủy sản ướp đông & nước mắm)",
                text: "Cho bảng số liệu:\n**Sản lượng thuỷ sản ướp đông và nước mắm của nước ta, giai đoạn 2015-2021**\n| Năm | 2015 | 2017 | 2019 | 2020 | 2021 |\n| Thủy sản ướp đông (nghìn tấn) | 1666 | 1946,2 | 2158,4 | 2194,1 | 2134,8 |\n| Nước mắm (triệu lít) | 339,5 | 373,7 | 378,8 | 375,4 | 417,8 |",
                subs: {
                    a: "Sản lượng thủy sản ướp đông và nước mắm đều tăng trong giai đoạn 2015 – 2021.",
                    b: "Tốc độ tăng trưởng của sản lượng thủy sản ướp đông cao hơn tốc độ tăng của nước mắm.",
                    c: "Sản lượng nước mắm tăng nhiều và nhanh hơn thủy sản ướp đông, giai đoạn 2015-2021.",
                    d: "Để thể hiện sản lượng thủy sản ướp đông và nước mắm, biểu đồ đường là thích hợp nhất."
                },
                ans: { a: true, b: true, c: false, d: false }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Sản lượng thuỷ sản nước ta năm 2022 là 9,1 triệu tấn. Trong đó tỉ trọng sản lượng nuôi trồng chiếm 56,0%. Hãy tính sản lượng khai thác thuỷ sản năm 2022 đạt bao nhiêu triệu tấn? *(làm tròn đến hàng đơn vị)*", ans: "4", unit: "triệu tấn", explanation: "9,1 × (100% - 56,0%) = 4,004 ≈ 4 triệu tấn" },
            { num: 2, text: "Cho bảng số liệu:\n**Sản lượng thủy sản khai thác và nuôi trồng của nước ta, giai đoạn 2010 – 2020.** *(Đv: Nghìn tấn)*\n| Năm | 2010 | 2015 | 2020 |\n| Khai thác | 2414,4 | 3049,9 | 3863,7 |\n| Nuôi trồng | 2728,3 | 3532,2 | 4633,5 |\nCho biết sản lượng thủy sản của nước ta năm 2020 tăng lên bao nhiêu % so với năm 2010 (coi năm 2010 = 100%)? *(làm tròn đến 1 chữ số thập phân của %)*", ans: "65,2", unit: "%", explanation: "Tổng 2010: 5.142,7; Tổng 2020: 8.497,2 ⇒ ((8.497,2 - 5.142,7) / 5.142,7) × 100% ≈ 65,2%" }
        ]
    },
    {
        id: 11,
        title: "Tổ chức lãnh thổ nông nghiệp",
        mcq: [
            [1,'C',"Sản phẩm chuyên môn hóa của vùng các cao nguyên phía tây vùng Nam Trung Bộ chủ yếu là",["Bò sữa.","Cây công nghiệp ngắn ngày.","Cây công nghiệp dài ngày.","Gia cầm."]],
            [2,'C',"Điểm giống nhau về điều kiện sinh thái nông nghiệp của ĐBSH và ĐBSCL là",["mùa đông lạnh.","diện tích tương đương.","đất phù sa sông.","diện tích đất phèn lớn."]],
            [3,'D',"Thế mạnh nông nghiệp chủ yếu ở trung du và miền núi nước ta là",["cây lâu năm và chăn nuôi lợn.","chăn gia cầm và cây hàng năm.","cây hàng năm và cây lâu năm.","cây lâu năm và chăn nuôi gia súc lớn."]],
            [4,'B',"Vùng ĐBSH và ĐBSCL có ngành chăn nuôi phát triển nhất nước ta là do",["các giống vật nuôi địa phương có giá trị kinh tế cao.","nguồn thức ăn phong phú, thị trường tiêu thụ rộng.","lực lượng lao động đông đảo, có nhiều kinh nghiệm.","có điều kiện tự nhiên thuận lợi, giống vật nuôi tốt."]],
            [7,'A',"Đặc điểm giống nhau về điều kiện sinh thái nông nghiệp của các cao nguyên phía tây vùng Nam Trung Bộ và Đông Nam Bộ là",["diện tích đất ba dan rộng lớn, thiếu nước vào mùa khô.","các cao nguyên xếp tầng rộng lớn, khí hậu cận xích đạo.","địa hình bán bình nguyên, khí hậu phân hóa rõ rệt theo độ cao.","nguồn nước dồi dào, có tiềm năng lớn cho nuôi trồng thủy sản."]],
            [8,'A',"Ý nghĩa chủ yếu của kinh tế trang trại đối với nông nghiệp nước ta là",["từng bước đưa nông nghiệp lên sản xuất hàng hóa.","sử dụng hợp lí tài nguyên vào phát triển sản xuất.","thúc đẩy nhanh sự chuyển dịch cơ cấu nông nghiệp.","góp phần vào việc đa dạng hóa cây trồng, vật nuôi."]],
            [9,'C',"Đa dạng hóa nông nghiệp sẽ có tác dụng chủ yếu là",["tạo ra nguồn hàng lớn tập trung cho xuất khẩu.","giảm bớt độc canh, tạo ra nguồn nguyên liệu lớn.","giảm thiểu rủi ro trước biến động của thị trường.","tạo điều kiện cho nông nghiệp hàng hóa phát triển."]],
            [11,'A',"Việc hình thành các vùng chuyên canh cây công nghiệp gắn với CN chế biến sẽ có tác động",["tạo thêm nhiều nguồn hàng xuất khẩu có giá trị.","thực hiện cơ giới hóa, hóa học hóa, thủy lợi hóa.","nâng cao chất lượng và hạ giá thành sản phẩm.","khai thác tốt hơn tiềm năng về đất đai, khí hậu."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1",
                text: "Cho thông tin sau:\n> Ở nước ta, các vùng chuyên canh được hình thành với quy mô lớn, tương đương với vùng nông nghiệp như các vùng chuyên canh cây công nghiệp: Nam Trung Bộ, Đông Nam Bộ, Trung du và miền núi phía Bắc; các vùng chuyên canh cây lương thực, thực phẩm: Đồng bằng sông Cửu Long, Đồng bằng sông Hồng,...",
                subs: {
                    a: "Đồng bằng sông Cửu Long là vùng sản xuất lúa lớn nhất nước ta hiện nay.",
                    b: "Các cao nguyên phía tây Nam Trung Bộ hình thành vùng chuyên canh cây công nghiệp lâu năm chủ yếu do khí hậu cận xích đạo, đất bazan màu mỡ phân bố tập trung trên bề mặt khá bằng phẳng.",
                    c: "Đông Nam Bộ hình thành vùng chuyên canh cây cao su với điều kiện đất badan và đất xám phù sa cổ, khí hậu xích đạo ổn định quanh năm.",
                    d: "Khó khăn chủ yếu với các vùng chuyên canh khi muốn mở rộng qui mô sản xuất là thiếu nước trầm trọng trong mùa khô, thiếu lao động."
                },
                ans: { a: true, b: true, c: false, d: false }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Cho bảng số liệu:\n**Số trang trại phân theo lĩnh vực hoạt động và phân theo vùng ở nước ta năm 2021** *(Đơn vị: trang trại)*\n| Tổng | Trồng trọt | Chăn nuôi | Nuôi trồng thủy sản | Khác |\n| 23 771 | 6 514 | 13 748 | 2 813 | 696 |\nTính tỉ trọng số lượng trang trại chăn nuôi trong cơ cấu số lượng trang trại nước ta năm 2021. *(làm tròn kết quả đến hàng đơn vị của %)*", ans: "58", unit: "%", explanation: "(13.748 / 23.771) × 100% ≈ 57,8% ≈ 58%" }
        ]
    },
    {
        id: 12,
        title: "Chuyển dịch cơ cấu ngành công nghiệp",
        mcq: [
            [1,'B',"Dựa vào tính chất tác động đến đối tượng lao động, công nghiệp nước ta được chia thành",["2 nhóm với 28 ngành.","4 nhóm với 34 ngành.","4 nhóm với 30 ngành.","5 nhóm với 31 ngành."]],
            [2,'B',"Cơ cấu CN theo lãnh thổ của nước ta có sự chuyển dịch nhằm mục đích chủ yếu nào sau đây?",["Tăng cường hội nhập với thế giới.","Khai thác thế mạnh của từng vùng.","Giải quyết việc làm, tăng thu nhập.","Phát triển đồng đều giữa các vùng."]],
            [3,'A',"Cơ cấu sản xuất công nghiệp của nước ta đang chuyển dịch theo hướng nào sau đây?",["Tăng tỉ trọng công nghiệp chế biến.","Tăng tỉ trọng công nghiệp khai thác.","Tăng tỉ trọng sản phẩm chất lượng thấp.","Giảm tỉ trọng của các sản phẩm cao cấp."]],
            [4,'B',"Tác động lớn nhất của quá trình công nghiệp hóa đến nền kinh tế nước ta là",["tạo thị trường có sức mua lớn.","thúc đẩy chuyển dịch cơ cấu kinh tế.","tăng thu nhập cho người dân.","tạo việc làm cho người lao động."]],
            [5,'B',"Nguyên nhân nào sau đây là chủ yếu làm cho mức độ tập trung công nghiệp hạn chế ở khu vực trung du, miền núi nước ta?",["Sự phân hóa tài nguyên thiên nhiên.","Hạ tầng giao thông vận tải hạn chế.","Vị trí địa lí không có nhiều thuận lợi.","Thiếu lao động có trình độ kĩ thuật."]],
            [6,'C',"Thế mạnh chủ yếu để phát triển công nghiệp của vùng núi là",["đất trồng đa dạng, diện tích rừng lớn.","đa dạng sinh vật, nhiều cảnh quan đẹp.","sông ngòi có trữ năng thủy điện lớn.","nhiều đồng cỏ để chăn nuôi đại gia súc."]],
            [7,'A',"Chiếm tỉ trọng lớn nhất trong cơ cấu giá trị sản xuất CN nước ta hiện nay là khu vực",["có vốn đầu tư nước ngoài.","Nhà nước.","ngoài nhà nước.","kinh tế tập thể."]],
            [8,'A',"Yếu tố nào sau đây tác động chủ yếu đến việc nâng cao chất lượng sản phẩm CN nước ta?",["Đầu tư theo chiều sâu, đổi mới trang thiết bị và công nghệ.","Tập trung vào phát triển nhiều ngành sản xuất khác nhau.","Gắn với nhu cầu thị trường tiêu thụ trong và ngoài nước.","Đào tạo và nâng cao trình độ tay nghề cho người lao động."]],
            [9,'A',"Đẩy mạnh đầu tư đổi mới trang thiết bị và công nghệ trong công nghiệp chủ yếu nhằm",["nâng cao về chất lượng và hạ giá thành sản phẩm.","đẩy nhanh quá trình chuyển dịch cơ cấu kinh tế.","phù hợp tình hình phát triển thực tế của đất nước.","đáp ứng nhu cầu thị trường trong và ngoài nước."]],
            [10,'D',"Sự phân hóa lãnh thổ công nghiệp là kết quả tác động của các nhân tố chủ yếu là",["điều kiện tự nhiên, nguồn tài nguyên thiên nhiên, dân cư và lao động.","nguồn lao động, cơ sở vật chất-kĩ thuật, thị trường, nguồn tài nguyên.","vị trí địa lí, điều kiện tự nhiên, chính sách phát triển của công nghiệp.","vị trí địa lí, tự nhiên, tài nguyên thiên nhiên, điều kiện kinh tế - xã hội."]],
            [11,'C',"Biện pháp chủ yếu để phát triển bền vững công nghiệp nước ta là",["phát triển giao thông vận tải, thông tin.","nâng cao chất lượng, hạ thấp giá thành.","đầu tư công nghệ, giảm thiểu ô nhiễm.","đào tạo nhân lực, đảm bảo nguyên liệu."]],
            [12,'D',"Nước ta cần phải xây dựng một cơ cấu ngành công nghiệp tương đối linh hoạt chủ yếu nhằm",["khai thác lợi thế về tài nguyên.","khai thác thế mạnh về lao động.","nâng cao chất lượng sản phẩm.","thích nghi với cơ chế thị trường."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1",
                text: "Cho thông tin sau:\n> Theo Quyết định số 27/2018/QĐ-TTg ngày 6-7-2018 của TTCP về việc ban hành hệ thống ngành kinh tế Việt Nam, ngành công nghiệp (cấp 1) gồm 4 nhóm với 34 ngành (cấp 2). Đó là các nhóm ngành công nghiệp khai khoáng (5 ngành); nhóm ngành công nghiệp chế biến, chế tạo (24 ngành); nhóm ngành công nghiệp sản xuất và phân phối điện, khí đốt, nước nóng, hơi nước và điều hòa không khí (1 ngành) và nhóm công nghiệp cung cấp nước, hoạt động quản lí và xử lí rác thải, nước thải (4 ngành).",
                subs: {
                    a: "Cơ cấu ngành công nghiệp của nước ta khá đa dạng, chia thành 3 nhóm ngành.",
                    b: "Cơ cấu ngành công nghiệp nước ta đang chuyển dịch theo hướng công nghiệp hóa, hiện đại hóa.",
                    c: "Mục đích chủ yếu của việc chuyển dịch cơ cấu ngành công nghiệp nước ta chủ yếu nhằm phát huy thế mạnh tài nguyên trong nước.",
                    d: "Nhóm công nghiệp khai khoáng giảm tỉ trọng chủ yếu do TNTN của nước ta hiện nay đã cạn kiệt."
                },
                ans: { a: false, b: true, c: false, d: false }, notes: {}
            },
            {
                num: 2, label: "Câu 2",
                text: "Cho thông tin sau:\n> Triển khai thực hiện Quyết định số 2146/QĐ-TTg ngày 01/12/2014 của Thủ tướng Chính phủ, trong giai đoạn 2015 - 2022, quá trình tái cơ cấu ngành công nghiệp đã tập trung phát triển các ngành công nghiệp ưu tiên hướng đến tập trung phát triển một số ngành công nghiệp: sản xuất sản phẩm có giá trị gia tăng cao; giá trị xuất khẩu lớn; tạo thị trường cho công nghiệp hỗ trợ phát triển; sử dụng công nghệ cao; tạo nhiều việc làm đòi hỏi trình độ cao; giảm dần các lĩnh vực sử dụng nhiều tài nguyên khoáng sản và lao động giản đơn.",
                subs: {
                    a: "Trong cơ cấu sản phẩm công nghiệp của nước ta có sự chuyển dịch tích cực.",
                    b: "Đẩy mạnh phát triển các sản phẩm có chất lượng cao nhằm đáp ứng nhu cầu thị trường tiêu thụ.",
                    c: "Để nâng cao khả năng cạnh tranh cho các sản phẩm công nghiệp nước ta trên thị trường, cần đẩy mạnh áp dụng khoa học công nghệ vào sản xuất, tăng chế biến.",
                    d: "Việc nâng cao trình độ lao động có ý nghĩa quan trọng trong việc thu hút đầu tư nước ngoài vào sản xuất các ngành công nghiệp sơ chế ở nước ta."
                },
                ans: { a: true, b: true, c: true, d: false }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Cho bảng số liệu:\n**Giá trị sản xuất công nghiệp phân theo thành phần kinh tế ở nước ta năm 2010 và 2021** *(Đơn vị: Nghìn tỉ đồng)*\n| Năm | 2010 | 2021 |\n| Khu vực kinh tế Nhà nước | 636,5 | 846,7 |\n| Khu vực kinh tế ngoài Nhà nước | 843,6 | 4 481,2 |\n| Khu vực có vốn đầu tư nước ngoài | 1 565,5 | 7 698,8 |\n| Tổng | 3 045,6 | 13 026,8 |\nCho biết tỉ trọng giá trị sản xuất công nghiệp của khu vực có vốn đầu tư nước ngoài năm 2021 của nước ta nhiều hơn khu vực kinh tế Nhà nước bao nhiêu %? *(làm tròn kết quả đến 1 chữ số thập phân)*", ans: "52,6", unit: "%", explanation: "Tỉ trọng ĐTNN (59,10%) - Nhà nước (6,50%) = 52,6%" },
            { num: 2, text: "Cho bảng số liệu:\n**Giá trị sản xuất công nghiệp theo thành phần kinh tế ở nước ta năm 2010 và 2021** *(Đơn vị: nghìn tỉ đồng)*\n| Năm | 2010 | 2021 |\n| Khu vực kinh tế nhà nước | 636,5 | 846,7 |\n| Khu vực kinh tế ngoài nhà nước | 843,6 | 4481,2 |\n| Khu vực có vốn đầu tư nước ngoài | 1565,5 | 7698,8 |\n| Tổng | 3045,6 | 13026,8 |\nCho biết giá trị sản xuất công nghiệp khu vực có vốn đầu tư nước ngoài tăng thêm gấp bao nhiêu lần phần tăng thêm của khu vực ngoài Nhà nước? *(làm tròn kết quả đến số thập phân thứ nhất)*", ans: "1,7", unit: "lần", explanation: "Phần tăng ĐTNN (6.133,3) / Phần tăng ngoài Nhà nước (3.637,6) ≈ 1,7 lần" }
        ]
    },
    {
        id: 13,
        title: "Một số ngành công nghiệp",
        mcq: [
            [1,'D',"Chiếm tỉ trọng lớn nhất trong cơ cấu sản lượng điện của nước ta hiện nay là",["thuỷ điện.","điện nguyên tử.","điện mặt trời.","nhiệt điện."]],
            [2,'C',"Các nhà máy nhiệt điện ở miền Bắc nước ta hoạt động chủ yếu dựa vào nguồn nhiên liệu nào sau đây?",["Khí đốt.","Dầu.","Than.","Gỗ."]],
            [3,'A',"Nhà máy thuỷ điện có công suất lớn nhất nước ta hiện nay là",["Sơn La.","Hoà Bình.","Trị An.","Yaly."]],
            [4,'A',"Sản phẩm nào sau đây của nước ta thuộc công nghiệp chế biến thủy, hải sản?",["Tôm hộp.","Lạp xưởng.","Gạo, ngô.","Đường mía."]],
            [5,'A',"Sản phẩm nào sau đây thuộc công nghiệp chế biến thịt và các sản phẩm từ thịt?",["Xúc xích.","Rượu, bia.","Gạo, ngô.","Nước mắm."]],
            [6,'B',"Nhiều nhà máy thủy điện được xây dựng ở nước ta vì",["vốn đầu tư xây dựng nhà máy ít.","có tiềm năng thủy điện rất lớn.","không tác động tới môi trường.","trình độ khoa học - kĩ thuật cao."]],
            [7,'D',"Loại than có giá trị khai thác lớn nhất ở nước ta là",["than nâu.","than bùn.","than mỡ.","than an-tra-xit."]],
            [8,'D',"Công nghiệp sản xuất, chế biến thực phẩm nước ta phát triển chủ yếu dựa vào",["nguồn vốn đầu tư nước ngoài.","cơ sở vật chất kỹ thuật rất tốt.","nguồn lao động dồi dào, giá rẻ.","nguồn nguyên liệu phong phú."]],
            [9,'A',"Công nghiệp dệt, may của nước ta phát triển mạnh dựa trên thế mạnh nổi bật nào sau đây?",["Nguồn lao động dồi dào, giá rẻ.","Kĩ thuật, công nghệ sản xuất cao.","Nguồn vốn đầu tư nước ngoài.","Nguyên liệu trong nước dồi dào."]],
            [10,'B',"Phát biểu nào sau đây đúng với ngành công nghiệp sản xuất điện tử, máy vi tính?",["Sử dụng lực lượng lao động đông đảo.","Cần lao động trẻ, trình độ chuyên môn.","Sử dụng nguồn nguyên, nhiên liệu lớn.","Cần một không gian sản xuất rộng lớn."]],
            [11,'C',"Công nghiệp khai thác dầu khí của nước ta phân bố nhiều nhất ở vùng nào sau đây?",["Bắc Trung Bộ.","Đồng bằng sông Cửu Long.","Đông Nam Bộ.","Trung du và miền núi Bắc Bộ."]],
            [12,'B',"Công nghiệp chế biến thủy hải sản của nước ta phân bố nhiều nhất ở vùng nào sau đây?",["Bắc Trung Bộ.","Đồng bằng sông Cửu Long.","Đông Nam Bộ.","Trung du và miền núi phía Bắc."]],
            [13,'C',"CN sản xuất giày, dép của nước ta phát triển dựa trên các thế mạnh chủ yếu nào sau đây?",["Lao động đông, cơ sở vật chất hiện đại.","Nguồn vốn đầu tư lớn, thị trường rộng.","Lao động đông, thị trường tiêu thụ lớn.","Cơ sở vật chất hiện đại, vốn đầu tư lớn."]],
            [14,'B',"Tiềm năng thủy điện lớn nhất của nước ta tập trung trên hệ thống sông nào sau đây?",["Sông Đồng Nai.","Sông Hồng.","Sông Thái Bình.","Sông Mã."]],
            [15,'D',"Ngành công nghiệp nào sau đây của nước ta cần phát triển đi trước một bước?",["Điện tử.","Hóa chất.","Cơ khí.","Điện."]],
            [16,'A',"Tiềm năng thủy điện nước ta tập trung nhiều nhất ở vùng",["Trung du và miền núi Bắc Bộ.","Đồng bằng sông Hồng.","Duyên hải miền Trung.","Đồng bằng sông Cửu Long."]],
            [17,'D',"Công nghiệp sản xuất đồ uống phát triển mạnh xung quanh các thành phố lớn do nguyên nhân chủ yếu nào sau đây?",["Lao động có kĩ thuật cao.","Có cơ sở vật chất kĩ thuật tốt.","Giao thông vận tải phát triển.","Thị trường tiêu thụ rộng lớn."]],
            [18,'B',"Điểm khác biệt cơ bản giữa các nhà máy nhiệt điện ở miền Bắc với miền Nam nước ta là",["các nhà máy ở miền Nam đều có quy mô lớn hơn miền Bắc.","miền Bắc sử dụng than còn miền Nam sử dụng dầu hoặc khí.","miền Bắc gần vùng nhiên liệu, miền Nam gần các thành phố.","các nhà máy miền Bắc được xây dựng muộn hơn miền Nam."]]
        ],
        tf: [
            {
                num: 1, label: "Câu 1 (Đồ uống)",
                text: "Cho thông tin sau:\n> Công nghiệp sản xuất đồ uống của nước ta phát triển nhờ nguồn nguyên liệu phong phú, thị trường mở rộng, công nghệ sản xuất ngày càng hiện đại. Cơ cấu sản phẩm của ngành đang thay đổi theo hướng tập trung vào việc nâng cao chất lượng, bảo đảm an toàn vệ sinh thực phẩm và bảo vệ môi trường. Vì vậy, sản phẩm của ngành ngày càng đáp ứng tốt hơn nhu cầu trong nước và xuất khẩu.",
                subs: {
                    a: "Áp dụng công nghệ hiện đại trong công nghiệp sản xuất đồ uống ở nước ta hiện nay góp phần làm giảm chi phí và tạo ra các sản phẩm chất lượng cao hơn.",
                    b: "CN sản xuất đồ uống ở nước ta hiện nay có xu hướng giảm các sản phẩm nguồn gốc tự nhiên.",
                    c: "Việc thay thế nguồn nguyên liệu nội địa bằng nguồn nguyên liệu nhập khẩu trong công nghiệp sản xuất đồ uống giúp nâng cao năng suất và phát triển bền vững.",
                    d: "Nước ta có thế mạnh để phát triển công nghiệp sản xuất đồ uống."
                },
                ans: { a: true, b: false, c: false, d: true }, notes: {}
            },
            {
                num: 2, label: "Câu 2 (Giày, dép)",
                text: "Cho thông tin sau:\n> Công nghiệp sản xuất giày, dép của nước ta phát triển dựa trên các thế mạnh về lao động, thị trường, chính sách,... Hiện nay, ngành có sản phẩm đa dạng, chú trọng nâng cao chất lượng nhằm đáp ứng tốt hơn nhu cầu trong nước và xuất khẩu. Xu hướng phát triển của ngành là áp dụng các thành tựu về khoa học công nghệ, sử dụng vật liệu thân thiện với môi trường.",
                subs: {
                    a: "Việc sử dụng nguồn nguyên, phụ liệu trong nước của ngành công nghiệp sản xuất giày, dép ở nước ta làm giảm hiệu quả khi tham gia vào chuỗi giá trị toàn cầu.",
                    b: "Chất lượng và khả năng cạnh tranh của sản phẩm công nghiệp sản xuất giày, dép ở nước ta đang được cải thiện do áp dụng công nghệ mới và tự động hóa trong sản xuất.",
                    c: "Hiện nay, công nghiệp sản xuất giày, dép ở nước ta chủ yếu tập trung sản xuất các sản phẩm cao cấp phục vụ thị trường nội địa.",
                    d: "Nước ta có điều kiện thuận lợi để phát triển công nghiệp sản xuất giày, dép."
                },
                ans: { a: false, b: true, c: false, d: true }, notes: {}
            },
            {
                num: 3, label: "Câu 3 (Điện Phú Mỹ)",
                text: "Cho thông tin sau:\n> Nhà máy điện Phú Mỹ là một tổ hợp gồm 6 nhà máy nhiệt điện tuốc-bin khí chu trình hỗn hợp được quản lí bởi Công ty Nhiệt điện Phú Mỹ (Phú Mỹ 1, Phú Mỹ 2.1 và 2.1MR, Phú Mỹ 4) và Công ty Dịch vụ Sửa chữa Các Nhà Máy Điện EVNGENCO3 - EPS (Phú Mỹ 3) thuộc Tổng công ty phát điện 3 (EVNGENCO3) và 1 nhà máy điện có vốn đầu tư nước ngoài là Phú Mỹ 2.2 BOT. Các nhà máy thuộc Công ty Nhiệt điện Phú Mỹ với tổng công suất 3.900 MW cung cấp khoảng 6,6% lượng điện của Việt Nam.",
                subs: {
                    a: "Các nhà máy thuộc tổ hợp sản xuất điện Phú Mỹ hoàn toàn là nguồn vốn đầu tư nước ngoài.",
                    b: "Sản lượng điện nước ta trong thời gian gần đây tăng nhanh chủ yếu do tăng sản lượng điện khí.",
                    c: "Giải pháp phát triển nhiệt điện theo hướng bền vững ở nước ta hiện nay là đẩy mạnh sử dụng khí hóa lỏng, áp dụng công nghệ, bảo vệ môi trường.",
                    d: "Ý nghĩa chủ yếu của việc đẩy mạnh nhiệt điện khí hóa lỏng trong giai đoạn hiện nay là đảm bảo nguồn điện cung ứng khi nhiệt điện than dừng hoạt động."
                },
                ans: { a: false, b: false, c: true, d: false }, notes: {}
            },
            {
                num: 4, label: "Câu 4 (Thủy điện nhỏ)",
                text: "Cho thông tin sau:\n> Việt Nam có hệ thống sông ngòi dày đặc phân bố trên khắp cả nước nên tiềm năng phát triển thủy điện nhỏ là rất lớn. Hiện Việt Nam có trên 1 000 địa điểm đã được xác định có tiềm năng phát triển thủy điện nhỏ, quy mô từ 10 KW tới 30 MW với tổng công suất lắp đặt trên 7 000 MW. Mặc dù tiềm năng lớn, nhưng hiện tại mới có 114 dự án thủy điện nhỏ với tổng công suất khoảng 850 MW đã cơ bản hoàn thành, 228 dự án với công suất trên 2 600 MW đang được xây dựng và 700 dự án đang giai đoạn nghiên cứu. Ngoài ra các dự án thủy điện cực nhỏ công suất dưới 100 KW phù hợp với vùng sâu, vùng xa, những nơi có địa hình hiểm trở có thể tự cung tự cấp theo lưới điện nhỏ và hộ gia đình cũng đã và đang được khai thác.",
                subs: {
                    a: "Các nhà máy thủy điện lớn cũng được xếp vào nhóm năng lượng tái tạo ở nước ta.",
                    b: "Các nhà máy thủy điện nhỏ góp phần giảm thiểu phát thải khí nhà kính, bảo vệ môi trường.",
                    c: "Phát triển thủy điện nhỏ mang lại ý nghĩa quan trọng trong việc đẩy mạnh CNH nông thôn.",
                    d: "Giải pháp phát triển các nhà máy thủy điện nhỏ là quy hoạch hợp lí, áp dụng khoa học kĩ thuật, nâng cao trình độ lao động."
                },
                ans: { a: true, b: true, c: true, d: true }, notes: {}
            },
            {
                num: 5, label: "Câu 5 (Điện gió)",
                text: "Cho thông tin sau:\n> Theo Ngân hàng Thế giới (WB), Việt Nam là nước có tiềm năng điện gió lớn nhất ĐNÁ với tổng tiềm năng điện gió ước đạt 513 360 MW, lớn gấp 200 lần công suất của thủy điện Sơn La, cao gấp 6 lần công suất dự kiến của ngành điện vào năm 2020 và lớn hơn nhiều so với tiềm năng các nước trong khu vực như Thái Lan (152 392 MW), Lào (182 252 MW) và Cambodia (26 000 MW). Nghiên cứu của WB cũng cho thấy, 8,6% diện tích đất liền của VN rất giàu tiềm năng, thuận lợi cho việc lắp đặt các tua-bin gió lớn. Con số tương ứng của Cambodia là 0,2%, Lào là 2,9% và Thái Lan là 0,2%.",
                subs: {
                    a: "Điện gió ở nước ta hiện nay được phát triển mạnh ở các tỉnh Nam Trung Bộ và ĐBSCL.",
                    b: "Các nhà máy điện gió có công suất còn nhỏ và hoạt động chưa ổn định chủ yếu do phụ thuộc vào điều kiện tự nhiên.",
                    c: "Việc mở rộng các nhà máy điện gió còn khó khăn khi nguồn vốn đầu tư nước ngoài còn rất ít, trong khi vốn đầu tư trong nước chủ yếu của Nhà nước.",
                    d: "Việc đẩy mạnh năng lượng gió là cần thiết do tác động tới môi trường tự nhiên là hoàn toàn không có, ngược lại hiệu quả kinh tế cao."
                },
                ans: { a: true, b: true, c: false, d: false }, notes: {}
            }
        ],
        short: [
            { num: 1, text: "Cho bảng số liệu:\n**Sản lượng gạo xay xát và đường kính của nước ta, giai đoạn 2015 – 2020** *(Đv: Nghìn tấn)*\n| Sản phẩm | 2015 | 2017 | 2019 | 2020 |\n| Gạo xay xát | 40 770 | 39 326 | 42 658,6 | 43 530,1 |\n| Đường kính | 1 842,1 | 1 747,5 | 1 853,6 | 1 711 |\n*(Nguồn: Niên giám thống kê Việt Nam 2021, NXB Thống kê, 2022)*\nCho biết tốc độ tăng trưởng sản lượng gạo xay xát năm 2020 so với năm 2015 (coi năm 2015 = 100%) lớn hơn tốc độ tăng trưởng của đường kính là bao nhiêu %? *(làm tròn kết quả đến 1 chữ số thập phân của %)*", ans: "13,9", unit: "%", explanation: "Gạo xay xát: (43 530,1 / 40 770) × 100% ≈ 106,77%; Đường kính: (1 711 / 1 842,1) × 100% ≈ 92,88%; Chênh lệch: 106,77% - 92,88% = 13,89% ≈ 13,9%" },
            { num: 2, text: "Cho bảng số liệu:\n**Sản lượng điện của nước ta, giai đoạn 2010 – 2021**\n| Năm | 2010 | 2015 | 2020 | 2021 |\n| Điện *(tỉ kWh)* | 91,7 | 157,9 | 231,5 | 244,9 |\n*(Nguồn: Niên giám Thống kê Việt Nam năm 2021, NXB Thống kê, 2022)*\nCăn cứ vào bảng số liệu trên, tính tốc độ tăng trưởng sản lượng điện của nước ta năm 2021 so với năm 2010 (coi năm 2010 = 100%). *(làm tròn kết quả đến hàng đơn vị của %)*", ans: "267", unit: "%", explanation: "Tốc độ tăng trưởng sản lượng điện: (244,9 / 91,7) × 100% ≈ 267,07% ≈ 267%" },
            { num: 3, text: "Cho bảng số liệu:\n**Sản lượng sữa tươi của nước ta, giai đoạn 2010 – 2021**\n| Năm | 2010 | 2015 | 2020 | 2021 |\n| Sữa tươi *(triệu lít)* | 520,6 | 1 027,9 | 1 296,8 | 1 288,2 |\n*(Nguồn: Niên giám thống kê năm 2016, 2022)*\nCho biết sản lượng sữa tươi năm 2021 gấp mấy lần sản lượng sữa tươi năm 2010 *(làm tròn kết quả đến một chữ số thập phân)*", ans: "2,5", unit: "lần", explanation: "Tỉ số sản lượng sữa tươi: 1 288,2 / 520,6 ≈ 2,47 ≈ 2,5 lần" }
        ]
    }
];
