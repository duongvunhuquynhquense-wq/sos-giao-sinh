// Du lieu chinh thuc tu bang Excel V2 (2).
const CARDS = [
  {
    "id": "QL01",
    "group": "Quản lý lớp học",
    "title": "Nói chuyện riêng, phản ứng khi bị nhắc",
    "description": "Trong lúc giáo viên hướng dẫn bài mới, hai học sinh cuối lớp liên tục trao đổi và cười nhỏ. Sau lần nhắc thứ hai, một em nói lớn: “Em đang hỏi bài bạn mà!”. Nhiều học sinh quay lại nhìn. Giáo viên còn khoảng 20 phút để hoàn thành bài và chưa biết hai em thực sự đang trao đổi điều gì.",
    "keywords": [
      "liên tục trao đổi",
      "nói lớn",
      "nhiều học sinh quay lại nhìn"
    ],
    "options": [
      {
        "text": "Tạm dừng khoảng một phút, mời học sinh nói ngắn gọn mục đích trao đổi trước lớp, rồi nhắc lại quy tắc phát biểu.",
        "explanation": "Tạo cơ hội giải thích ngay, nhưng dễ khiến học sinh phải tự bảo vệ mình trước lớp và kéo dài tranh luận."
      },
      {
        "text": "Ghi nhận khả năng em đang hỏi bài, đề nghị hai em tạm dừng trao đổi; tiếp tục hướng dẫn và kiểm tra nhu cầu riêng ngay sau phần này.",
        "explanation": "Duy trì nhịp học, không quy kết động cơ và có thời điểm xác minh rõ ràng."
      },
      {
        "text": "Cho hai em trao đổi thêm một phút với điều kiện ghi lại câu hỏi, rồi mời một em nêu thắc mắc ở phần hỏi đáp.",
        "explanation": "Khuyến khích hỏi bài, nhưng cho phép ngoại lệ trước khi xác minh có thể làm quy tắc mất nhất quán."
      }
    ],
    "best": 1,
    "steps": [
      "Đến gần và nói nhỏ: “Hai em tạm dừng trao đổi để theo dõi phần này nhé”.",
      "Nếu em phản ứng, đáp: “Cô hiểu em có thể đang hỏi bài; lát nữa cô sẽ nghe câu hỏi của em”.",
      "Tiếp tục hướng dẫn; đến phần hỏi đáp, chủ động kiểm tra em cần giải thích điều gì.",
      "Nếu tái diễn, trao đổi riêng để thống nhất cách xin hỗ trợ mà không làm gián đoạn lớp."
    ],
    "principles": [
      "Kỷ luật tích cực",
      "Tôn trọng nhân cách người học"
    ],
    "do": [
      "Nhắc hành vi, không quy kết",
      "hẹn thời điểm nghe học sinh"
    ],
    "avoid": [
      "Tranh luận để thắng trước lớp",
      "suy đoán học sinh cố tình chống đối"
    ],
    "openQuestion": "Nếu em tiếp tục nói “Cô không công bằng” trước lớp, bạn sẽ đáp một câu gì để hạ nhiệt?",
    "why": "Giữ nhịp học, không suy đoán ý định học sinh và có bước xác minh sau phần hướng dẫn.",
    "limit": "Nếu học sinh cần trợ giúp khẩn cấp về bài, giáo viên có thể hỗ trợ ngắn ngay lúc đó.",
    "example": "“Cô ghi nhận em đang hỏi bài; hai em theo dõi phần này, cô sẽ nghe câu hỏi ngay sau đó.”",
    "image": "images/QL01.png"
  },
  {
    "id": "QL02",
    "group": "Quản lý lớp học",
    "title": "Dùng điện thoại khi làm bài",
    "description": "Trong giờ làm bài cá nhân, giáo viên thấy một học sinh nhiều lần nhìn điện thoại đặt dưới bàn. Em giải thích rằng đang tra nghĩa thuật ngữ vì không hiểu đề. Lớp chưa được thông báo cho phép dùng điện thoại; một số bạn khác cũng đang gặp khó với thuật ngữ đó. Giáo viên cần bảo đảm quy tắc chung mà không vội kết luận em gian lận.",
    "keywords": [
      "nhiều lần nhìn điện thoại",
      "tra nghĩa thuật ngữ",
      "chưa được phép dùng điện thoại"
    ],
    "options": [
      {
        "text": "Đề nghị em cất điện thoại, hỏi nhanh thuật ngữ cần tra và giải thích cho cả lớp; nhắc quy tắc xin phép sử dụng thiết bị.",
        "explanation": "Giải quyết nhu cầu học tập có thể có thật mà vẫn áp dụng quy tắc chung."
      },
      {
        "text": "Cho em tra cứu thêm hai phút dưới sự quan sát, rồi đề nghị cả lớp thống nhất cách dùng thiết bị trong những bài sau.",
        "explanation": "Linh hoạt và hỗ trợ học sinh, nhưng tạo ngoại lệ tức thời khi lớp chưa thống nhất."
      },
      {
        "text": "Yêu cầu em đặt điện thoại lên bàn giáo viên đến hết giờ nếu nội quy cho phép, sau đó trao đổi riêng về mục đích sử dụng.",
        "explanation": "Có thể phù hợp khi nội quy quy định rõ, nhưng không nên tự ý thu giữ hoặc kiểm tra dữ liệu riêng tư."
      }
    ],
    "best": 0,
    "steps": [
      "Tiếp cận kín đáo: “Em đang cần tra thuật ngữ nào?”.",
      "Yêu cầu tạm cất điện thoại vì chưa có quy định cho phép sử dụng trong hoạt động này.",
      "Giải thích thuật ngữ cho cả lớp và chỉ cách xin phép tra cứu hoặc dùng tài liệu thay thế.",
      "Sau giờ, làm rõ nhu cầu và thống nhất quy tắc sử dụng thiết bị cho lần sau."
    ],
    "principles": [
      "Công bằng trong quản lý lớp",
      "Bảo vệ quyền riêng tư"
    ],
    "do": [
      "Hỏi thuật ngữ cần tra",
      "công bố quy tắc thiết bị"
    ],
    "avoid": [
      "Tự ý mở dữ liệu điện thoại",
      "thu giữ trái nội quy"
    ],
    "openQuestion": "Nếu lớp thường xuyên cần tra cứu thuật ngữ, bạn sẽ thay đổi quy định sử dụng thiết bị ra sao?",
    "why": "Bảo đảm quy tắc chung đồng thời đáp ứng nhu cầu giải thích thuật ngữ của nhiều học sinh.",
    "limit": "Phải kiểm tra nội quy cụ thể; không tự ý giữ hay xem điện thoại.",
    "example": "“Em cất điện thoại giúp cô. Thuật ngữ nào khiến em khó hiểu để cô giải thích cho lớp?”",
    "image": "images/QL02.png"
  },
  {
    "id": "QL03",
    "group": "Quản lý lớp học",
    "title": "Lớp ồn khi chuyển hoạt động",
    "description": "Sau khi giáo viên yêu cầu chuyển sang thảo luận nhóm, học sinh di chuyển bàn ghế, trao đổi lớn tiếng. Ba phút trôi qua nhưng một số nhóm vẫn chưa xác định được ai ghi chép, ai trình bày. Chỉ còn mười phút cho hoạt động. Giáo viên cần đưa lớp vào nhiệm vụ mà không làm mất hoàn toàn mục tiêu hợp tác.",
    "keywords": [
      "trao đổi lớn tiếng",
      "chưa xác định được vai trò",
      "còn mười phút"
    ],
    "options": [
      {
        "text": "Dùng tín hiệu tập trung, nhắc sản phẩm cần nộp và thời gian còn lại; phân vai nhanh rồi cho nhóm tiếp tục.",
        "explanation": "Khôi phục trật tự và giải quyết trực tiếp tình trạng chưa rõ nhiệm vụ, giữ mục tiêu hợp tác."
      },
      {
        "text": "Tạm dừng nhóm trong hai phút để giáo viên làm mẫu cách phân vai, sau đó cho nhóm tiếp tục với nhiệm vụ rút gọn.",
        "explanation": "Hữu ích khi nhiều nhóm chưa hiểu cách phân vai, nhưng chiếm thêm thời gian làm việc."
      },
      {
        "text": "Đề nghị nhóm trưởng tự phân vai trong một phút, giáo viên đến hỗ trợ nhóm chưa khởi động thay vì nhắc chung.",
        "explanation": "Tăng tự chủ, nhưng nhóm đang lúng túng có thể cần chỉ dẫn chung trước khi tự quản."
      }
    ],
    "best": 0,
    "steps": [
      "Ra tín hiệu tập trung đã quy ước và đợi lớp phản hồi.",
      "Nêu sản phẩm cần có và thời gian còn lại bằng hai câu ngắn.",
      "Giao vai điều phối, ghi chép, báo cáo; yêu cầu mỗi nhóm xác nhận người phụ trách.",
      "Sau một phút kiểm tra nhóm chưa bắt đầu và hỗ trợ bằng nhiệm vụ nhỏ đầu tiên."
    ],
    "principles": [
      "Tổ chức hoạt động học tập rõ mục tiêu",
      "Quản lý lớp học tích cực"
    ],
    "do": [
      "Nêu đầu ra và thời gian",
      "kiểm tra nhóm chưa bắt đầu"
    ],
    "avoid": [
      "Chỉ trách học sinh ồn",
      "hủy hoạt động ngay"
    ],
    "openQuestion": "Nếu sau hai phút vẫn có nhóm chưa bắt đầu, bạn sẽ hỗ trợ nhóm đó bằng cách nào?",
    "why": "Giải quyết sự thiếu rõ ràng về vai trò và đầu ra thay vì chỉ yêu cầu lớp im lặng.",
    "limit": "Nếu mất an toàn khi di chuyển bàn ghế, ưu tiên ổn định an toàn trước.",
    "example": "“Mỗi nhóm cần một ý kiến chung; một bạn ghi, một bạn trình bày, còn tám phút.”",
    "image": "images/QL03.png"
  },
  {
    "id": "QL04",
    "group": "Quản lý lớp học",
    "title": "Đến muộn trong giờ kiểm tra",
    "description": "Khi bài kiểm tra 15 phút đã bắt đầu được năm phút, một học sinh đến cửa lớp, thở gấp và xin phép vào. Em nói xe bị hỏng nhưng chưa có xác nhận. Cả lớp đang tập trung làm bài; quy định về học sinh đến muộn cần được thực hiện nhất quán. Giáo viên phải quyết định cách cho em tham gia mà không gây gián đoạn.",
    "keywords": [
      "đến cửa lớp",
      "xe bị hỏng",
      "bài kiểm tra"
    ],
    "options": [
      {
        "text": "Cho em vào lớp yên lặng, ghi nhận thời điểm đến và áp dụng quy định kiểm tra hiện hành; hỏi riêng lý do sau giờ.",
        "explanation": "Ít gián đoạn, không kết luận khi chưa xác minh và tuân thủ quy trình."
      },
      {
        "text": "Cho em vào làm bài và đề xuất thời gian bù sau giờ nếu lịch học và quy định của trường cho phép.",
        "explanation": "Hướng đến cơ hội công bằng nhưng chỉ khả thi khi được quy chế và lịch học cho phép."
      },
      {
        "text": "Mời em chờ ở vị trí gần cửa trong khi giáo viên ổn định lớp, sau đó nhanh chóng xác nhận điều kiện dự kiểm tra.",
        "explanation": "Tránh làm phiền tức thời nhưng có nguy cơ làm học sinh mất thêm thời gian không cần thiết."
      }
    ],
    "best": 0,
    "steps": [
      "Ra hiệu cho học sinh vào chỗ để không làm gián đoạn lớp.",
      "Ghi nhận giờ đến và giải thích ngắn quy định áp dụng cho người đến muộn.",
      "Sau kiểm tra, hỏi riêng về việc xe hỏng và khả năng cần hỗ trợ.",
      "Nếu cần điều chỉnh cách đánh giá, xin ý kiến người có thẩm quyền theo quy chế trường."
    ],
    "principles": [
      "Công bằng và nhất quán",
      "Tôn trọng hoàn cảnh cá nhân"
    ],
    "do": [
      "Ghi nhận giờ đến",
      "trao đổi lý do riêng"
    ],
    "avoid": [
      "Công khai lý do cá nhân",
      "tự đặt hình phạt"
    ],
    "openQuestion": "Nếu nội quy không cho làm bù thời gian, bạn sẽ giải thích quyết định với học sinh thế nào?",
    "why": "Không làm gián đoạn cả lớp và không suy đoán nguyên nhân đến muộn.",
    "limit": "Thời gian làm bù, điều kiện dự kiểm tra phải theo quy chế hiện hành.",
    "example": "“Em vào chỗ và bắt đầu làm bài; sau giờ cô sẽ trao đổi về việc đến muộn.”",
    "image": "images/QL04.png"
  },
  {
    "id": "DH01",
    "group": "Tổ chức hoạt động dạy học",
    "title": "Câu hỏi vượt ngoài hiểu biết của giáo viên",
    "description": "Đang giải thích một hiện tượng, giáo viên nhận được câu hỏi mở rộng từ học sinh. Câu hỏi liên quan trực tiếp bài học nhưng vượt ngoài nội dung đã chuẩn bị; giáo viên nhớ hai cách giải thích khác nhau và chưa chắc cách nào chính xác. Nhiều học sinh chờ câu trả lời, trong khi lớp còn một hoạt động quan trọng cần hoàn thành.",
    "keywords": [
      "câu hỏi mở rộng",
      "chưa chắc cách nào chính xác",
      "hoạt động quan trọng"
    ],
    "options": [
      {
        "text": "Nêu một giả thuyết có điều kiện, yêu cầu học sinh ghi lại và cùng đối chiếu tài liệu sau tiết học.",
        "explanation": "Khuyến khích tư duy giả thuyết, nhưng dễ khiến giả thuyết bị nhớ nhầm thành kết luận."
      },
      {
        "text": "Cảm ơn câu hỏi, nêu rõ phần chưa chắc chắn, ghi lại để kiểm chứng bằng nguồn tin cậy và hẹn phản hồi cụ thể.",
        "explanation": "Trung thực về giới hạn kiến thức, giữ nhịp bài và cam kết kiểm chứng có thời hạn."
      },
      {
        "text": "Dành ba phút cho cả lớp tìm nguồn nhanh trên thiết bị nếu được phép, rồi quay lại bài khi chưa có kết luận chắc chắn.",
        "explanation": "Tạo cơ hội tra cứu tại chỗ nhưng phụ thuộc thiết bị, chất lượng nguồn và thời gian còn lại."
      }
    ],
    "best": 1,
    "steps": [
      "Ghi nhận: “Câu hỏi này rất đáng tìm hiểu”.",
      "Phân biệt điều đã biết với điều chưa thể khẳng định; không đoán thành đáp án chắc chắn.",
      "Ghi lại câu hỏi, nguồn dự định kiểm tra và thời điểm trả lời.",
      "Kiểm chứng bằng tài liệu phù hợp; phản hồi đúng hẹn và sửa công khai nếu trước đó đã nói sai."
    ],
    "principles": [
      "Trung thực khoa học",
      "Khuyến khích tư duy phản biện"
    ],
    "do": [
      "Thừa nhận phần chưa biết",
      "hẹn và thực hiện kiểm chứng"
    ],
    "avoid": [
      "Bịa câu trả lời",
      "chế giễu câu hỏi"
    ],
    "openQuestion": "Nếu học sinh hỏi lại “Vậy cô cũng không biết ạ?”, bạn sẽ trả lời thế nào?",
    "why": "Trung thực về giới hạn kiến thức và tạo cam kết kiểm chứng có thể thực hiện.",
    "limit": "Nếu câu hỏi ảnh hưởng trực tiếp tới an toàn, cần xác minh ngay thay vì trì hoãn.",
    "example": "“Phần này cô chưa có nguồn đủ chắc; cô sẽ kiểm tra và trả lời vào tiết sau.”",
    "image": "images/DH01.png"
  },
  {
    "id": "DH02",
    "group": "Tổ chức hoạt động dạy học",
    "title": "Cả lớp cùng hiểu sai khái niệm",
    "description": "Sau phần giảng về một khái niệm mới, giáo viên hỏi “Các em hiểu chưa?” và lớp im lặng. Phiếu kiểm tra nhanh cho thấy hơn nửa lớp chọn cùng một đáp án sai. Chỉ còn tám phút trước khi chuyển sang nội dung tiếp theo. Giáo viên cần quyết định nên dừng để tháo gỡ hiểu nhầm hay giữ tiến độ bài dạy.",
    "keywords": [
      "hơn nửa lớp",
      "cùng một đáp án sai",
      "còn tám phút"
    ],
    "options": [
      {
        "text": "Cho học sinh làm một ví dụ vận dụng nhanh để xem lỗi có lặp lại, rồi chuyển bài và giao phần ôn tập ở nhà.",
        "explanation": "Bảo đảm tiến độ và có thêm bài tập, nhưng có thể để hiểu nhầm kéo dài."
      },
      {
        "text": "Cho học sinh thảo luận cặp đôi về đáp án sai, yêu cầu nêu căn cứ, rồi giáo viên chốt lại bằng một ví dụ phản chứng.",
        "explanation": "Kích hoạt giải thích từ học sinh; hiệu quả hơn nếu giáo viên kiểm chứng, tránh lan truyền lỗi chung."
      },
      {
        "text": "Chỉ ra điểm hiểu nhầm qua phiếu kiểm tra, đổi cách minh họa và kiểm tra lại ngay bằng một câu hỏi ngắn.",
        "explanation": "Dựa vào bằng chứng và kiểm tra lại ngay, phù hợp khi hơn nửa lớp cùng mắc lỗi."
      }
    ],
    "best": 2,
    "steps": [
      "Nêu kết quả kiểm tra ẩn danh: “Nhiều bạn đang nhầm ở điểm này”.",
      "Dùng ví dụ đối chiếu hoặc sơ đồ để làm rõ ranh giới của khái niệm.",
      "Cho từng học sinh trả lời một câu kiểm tra mới, không chỉ hỏi “đã hiểu chưa”.",
      "Nếu lỗi còn phổ biến, dành thêm thời gian hoặc điều chỉnh hoạt động tiếp theo."
    ],
    "principles": [
      "Đánh giá thường xuyên vì sự tiến bộ",
      "Điều chỉnh dạy học theo phản hồi"
    ],
    "do": [
      "Dùng câu hỏi chẩn đoán",
      "kiểm tra lại sau giải thích"
    ],
    "avoid": [
      "Coi im lặng là hiểu",
      "đổ lỗi học sinh"
    ],
    "openQuestion": "Nếu sau lần giải thích thứ hai vẫn còn một phần ba lớp trả lời sai, bạn sẽ làm gì tiếp?",
    "why": "Có bằng chứng hơn nửa lớp hiểu sai, nên phải sửa hiểu nhầm và kiểm tra lại ngay.",
    "limit": "Nếu sai sót bắt nguồn từ đề hoặc cách giảng, giáo viên cần thừa nhận và điều chỉnh.",
    "example": "“Nhiều bạn đang nhầm điểm này. Mình thử đối chiếu hai ví dụ và trả lời lại nhé.”",
    "image": "images/DH02.png"
  },
  {
    "id": "DH03",
    "group": "Tổ chức hoạt động dạy học",
    "title": "Một người làm hết việc nhóm",
    "description": "Trong hoạt động nhóm, một học sinh chủ động viết gần hết sản phẩm, ba bạn còn lại chủ yếu quan sát hoặc chép theo. Khi giáo viên kiểm tra, nhóm đã hoàn thành đúng thời hạn nhưng không ai ngoài bạn viết chính giải thích được kết quả. Mục tiêu bài học là mỗi thành viên đều phải tham gia lập luận, không chỉ nộp sản phẩm.",
    "keywords": [
      "viết gần hết sản phẩm",
      "không ai giải thích được",
      "mỗi thành viên"
    ],
    "options": [
      {
        "text": "Ghi nhận sản phẩm đã hoàn thành, yêu cầu mỗi thành viên tự giải thích phần mình hiểu và điều chỉnh phân vai từ hoạt động sau.",
        "explanation": "Không gián đoạn nhưng bỏ lỡ cơ hội tham gia ngay trong hoạt động này."
      },
      {
        "text": "Dừng ngắn để chia nhiệm vụ còn lại thành phần nhỏ, giao rõ vai và mời từng thành viên giải thích trước khi nộp.",
        "explanation": "Điều chỉnh cơ chế hợp tác tức thời và kiểm tra trách nhiệm cá nhân."
      },
      {
        "text": "Giữ người làm nhanh ở vai trò tổng hợp, giao ba bạn còn lại kiểm tra bằng chứng và phản biện kết quả ngay trong nhóm.",
        "explanation": "Khai thác thế mạnh từng người, nhưng dễ duy trì vai trò áp đảo nếu ba bạn chỉ kiểm tra hình thức."
      }
    ],
    "best": 1,
    "steps": [
      "Quan sát sản phẩm và hỏi từng người đang đảm nhiệm phần nào.",
      "Chia phần còn lại thành nhiệm vụ nhỏ vừa sức, tránh giao việc hình thức.",
      "Ấn định vài phút và yêu cầu mỗi thành viên tạo một đóng góp nhìn thấy được.",
      "Mời từng người giải thích đóng góp; sau hoạt động phản hồi về cách hợp tác."
    ],
    "principles": [
      "Học tập hợp tác",
      "Bảo đảm cơ hội tham gia"
    ],
    "do": [
      "Phân vai nhỏ",
      "kiểm tra đóng góp từng người"
    ],
    "avoid": [
      "Đồng nhất ít nói với lười",
      "chỉ khen người làm nhanh"
    ],
    "openQuestion": "Nếu một bạn vẫn im lặng vì sợ nói sai, bạn sẽ giao nhiệm vụ vừa sức nào cho em?",
    "why": "Điều chỉnh mức tham gia của từng thành viên ngay trong hoạt động hiện tại.",
    "limit": "Không giả định người ít nói là lười; cần hỏi và giao việc vừa sức.",
    "example": "“Mỗi bạn phụ trách một ý; trước khi nộp, từng bạn giải thích phần của mình.”",
    "image": "images/DH03.png"
  },
  {
    "id": "DH04",
    "group": "Tổ chức hoạt động dạy học",
    "title": "Phản biện đáp án có dẫn chứng",
    "description": "Trong giờ chữa bài, một học sinh đưa ra cách giải thích khác với đáp án giáo viên dự kiến và chỉ rõ hai dẫn chứng. Một số bạn đồng tình, số khác cho rằng phải theo đáp án mẫu. Giáo viên chưa xác định cách giải thích mới có đáp ứng đầy đủ tiêu chí chấm hay không. Cả lớp đang chờ kết luận và thời gian tiết học còn ít.",
    "keywords": [
      "khác với đáp án",
      "hai dẫn chứng",
      "tiêu chí chấm"
    ],
    "options": [
      {
        "text": "Ghi nhận lập luận khác đáp án mẫu, tạm chưa kết luận và hẹn đối chiếu tiêu chí sau giờ rồi phản hồi.",
        "explanation": "Tránh phán đoán vội nhưng học sinh chưa được phản hồi kịp thời."
      },
      {
        "text": "Mời học sinh nêu căn cứ ngắn, đối chiếu công khai với tiêu chí đánh giá và công nhận phần hợp lý hoặc chỉ rõ phần thiếu.",
        "explanation": "Công khai tiêu chí, khuyến khích phản biện có chứng cứ và phản hồi ngay."
      },
      {
        "text": "Giữ đáp án mẫu cho thống nhất tiến độ, cho học sinh gửi bằng chứng để xem xét điều chỉnh điểm sau tiết học.",
        "explanation": "Giữ tiến độ nhưng có nguy cơ đề cao đáp án mẫu hơn lập luận có căn cứ."
      }
    ],
    "best": 1,
    "steps": [
      "Nhắc lại ý của học sinh để xác nhận đã hiểu đúng.",
      "Yêu cầu chỉ ra dữ kiện hoặc dẫn chứng hỗ trợ cách hiểu.",
      "Đối chiếu trực tiếp mục tiêu bài và tiêu chí đánh giá đã công bố.",
      "Nêu phần hợp lý, phần cần bổ sung; sửa đánh giá nếu chứng cứ cho thấy cần sửa."
    ],
    "principles": [
      "Đánh giá dựa trên tiêu chí",
      "Tôn trọng tư duy độc lập"
    ],
    "do": [
      "Yêu cầu bằng chứng",
      "đối chiếu tiêu chí công khai"
    ],
    "avoid": [
      "Áp đặt đáp án mẫu",
      "cho điểm theo cảm tính"
    ],
    "openQuestion": "Nếu hai cách giải thích đều có căn cứ nhưng khác nhau về trọng tâm, bạn sẽ chấm thế nào?",
    "why": "Đánh giá dựa trên tiêu chí và bằng chứng, không chỉ dựa vào đáp án mẫu.",
    "limit": "Nếu thiếu thời gian, có thể hẹn đối chiếu nhưng phải phản hồi sau đó.",
    "example": "“Em chỉ ra dẫn chứng; cả lớp cùng so với tiêu chí đã thống nhất.”",
    "image": "images/DH04.png"
  },
  {
    "id": "UX01",
    "group": "Giao tiếp và ứng xử sư phạm",
    "title": "Bị bạn cười khi trả lời sai",
    "description": "Một học sinh vừa trả lời sai thì vài bạn bật cười. Em đỏ mặt, cúi xuống và từ chối trả lời tiếp. Giáo viên nhận thấy em thường ít phát biểu, nhưng nếu dừng bài quá lâu thì cả lớp sẽ chú ý nhiều hơn đến em. Giáo viên cần bảo vệ sự an toàn tâm lý và tiếp tục hoạt động học tập.",
    "keywords": [
      "vài bạn bật cười",
      "từ chối trả lời tiếp",
      "an toàn tâm lý"
    ],
    "options": [
      {
        "text": "Nhắc lớp về thái độ tôn trọng, ghi nhận nỗ lực của em và cho em chọn trả lời tiếp, nhận gợi ý hoặc tạm dừng.",
        "explanation": "Can thiệp ngay vào hành vi thiếu tôn trọng, bảo vệ quyền lựa chọn và giữ nhịp học."
      },
      {
        "text": "Yêu cầu các bạn vừa cười nói lời xin lỗi ngay, rồi động viên em trả lời thêm một lần để lấy lại tự tin.",
        "explanation": "Có ý định khôi phục công bằng, nhưng xin lỗi công khai và yêu cầu trả lời tiếp có thể làm em bị chú ý thêm."
      },
      {
        "text": "Chuyển câu hỏi sang bạn khác để giảm chú ý, sau giờ hỏi thăm em và nhắc cả lớp về cách phản hồi tôn trọng.",
        "explanation": "Giảm áp lực trước mắt, nhưng trì hoãn nhắc chuẩn mực khiến hành vi cười nhạo dễ bị xem nhẹ."
      }
    ],
    "best": 0,
    "steps": [
      "Nói ngắn: “Lớp mình không cười nhạo khi bạn trả lời chưa đúng”.",
      "Ghi nhận nỗ lực hoặc một ý đúng cụ thể của học sinh.",
      "Cho em quyền chọn trả lời tiếp, nhận gợi ý hoặc tạm dừng, không ép.",
      "Sau giờ hỏi thăm riêng và theo dõi tương tác của các bạn."
    ],
    "principles": [
      "An toàn tâm lý trong lớp học",
      "Tôn trọng nhân cách người học"
    ],
    "do": [
      "Nhắc chuẩn mực ngay",
      "cho học sinh quyền tạm dừng"
    ],
    "avoid": [
      "Ép xin lỗi và trả lời trước lớp",
      "bỏ qua cười nhạo"
    ],
    "openQuestion": "Nếu em nói “Em không muốn phát biểu nữa”, bạn sẽ đáp thế nào để không gây áp lực?",
    "why": "Chặn hành vi cười nhạo ngay nhưng tránh khiến học sinh bị chú ý và ép buộc thêm.",
    "limit": "Nếu cười nhạo kéo dài, cần xử lý riêng theo quy tắc chống bắt nạt.",
    "example": "“Lớp mình tôn trọng khi bạn trả lời sai. Em có thể tiếp tục hoặc tạm dừng nhé.”",
    "image": "images/UX01.png"
  },
  {
    "id": "UX02",
    "group": "Giao tiếp và ứng xử sư phạm",
    "title": "Phản ứng vì cho rằng giáo viên thiên vị",
    "description": "Khi giáo viên nhắc một học sinh chưa nộp bài, em phản ứng: “Bạn khác cũng nộp muộn mà cô chỉ nhắc em!”. Hai bạn bên cạnh gật đầu đồng tình. Giáo viên chưa kiểm tra lại danh sách nộp bài, nhưng cần giữ quy định chung và tránh tranh luận cá nhân trước lớp. Sự việc xảy ra ngay trước lúc bắt đầu hoạt động mới.",
    "keywords": [
      "cô chỉ nhắc em",
      "chưa kiểm tra lại",
      "quy định chung"
    ],
    "options": [
      {
        "text": "Giải thích giáo viên đang theo dõi việc nộp bài của cả lớp, yêu cầu em nộp trước và sẽ rà soát các trường hợp khác sau.",
        "explanation": "Giữ tiến độ nhưng lời khẳng định trước khi kiểm tra dễ khiến học sinh thấy bị bác bỏ."
      },
      {
        "text": "Ghi nhận phản ánh, nhắc quy định áp dụng cho tất cả, hẹn kiểm tra danh sách và phản hồi kết quả sau hoạt động.",
        "explanation": "Thừa nhận thắc mắc, duy trì quy định và cam kết xác minh bằng chứng."
      },
      {
        "text": "Dừng hai phút để rà soát danh sách nộp bài cùng đại diện lớp, sau đó quyết định có cần điều chỉnh nhắc nhở.",
        "explanation": "Minh bạch nhanh, nhưng có nguy cơ lộ thông tin cá nhân và biến tiết học thành đối chất."
      }
    ],
    "best": 1,
    "steps": [
      "Nói: “Cô ghi nhận thắc mắc của em về sự công bằng”.",
      "Nhắc ngắn quy định nộp bài chung, không kết luận em cố tình chống đối.",
      "Sau hoạt động, đối chiếu danh sách và các trường hợp tương tự.",
      "Nếu đã nhắc thiếu nhất quán, nhận trách nhiệm và điều chỉnh cách thông báo phù hợp, không công khai dữ liệu cá nhân."
    ],
    "principles": [
      "Công bằng và minh bạch",
      "Lắng nghe tích cực"
    ],
    "do": [
      "Xác minh danh sách",
      "nhận trách nhiệm nếu sai"
    ],
    "avoid": [
      "Phủ nhận phản ánh khi chưa kiểm tra",
      "công khai dữ liệu riêng"
    ],
    "openQuestion": "Nếu kiểm tra xong thấy bạn ấy nói đúng, bạn sẽ sửa sai trước lớp như thế nào?",
    "why": "Không phủ nhận cảm giác bất công, xác minh danh sách trước khi kết luận.",
    "limit": "Không công bố thông tin nộp bài cá nhân của học sinh khác.",
    "example": "“Cô ghi nhận điều em nói. Sau hoạt động cô sẽ kiểm tra và phản hồi công bằng.”",
    "image": "images/UX02.png"
  },
  {
    "id": "UX03",
    "group": "Giao tiếp và ứng xử sư phạm",
    "title": "Chen ngang liên tục để phát biểu",
    "description": "Trong lúc giáo viên giải thích nhiệm vụ, một học sinh liên tục chen ngang bằng những câu hỏi chưa liên quan. Khi được nhắc chờ lượt, em nói: “Em chỉ muốn phát biểu!”. Một số bạn khác cũng bắt đầu nói theo khiến hướng dẫn bị đứt đoạn. Giáo viên muốn giữ sự chủ động của em nhưng phải bảo đảm cơ hội tham gia cho cả lớp.",
    "keywords": [
      "liên tục chen ngang",
      "muốn phát biểu",
      "hướng dẫn bị đứt đoạn"
    ],
    "options": [
      {
        "text": "Mời em ghi lại câu hỏi, hẹn thời điểm giải đáp và nhắc quy tắc chờ lượt phát biểu áp dụng cho cả lớp.",
        "explanation": "Giữ hứng thú hỏi nhưng đặt giới hạn rõ và công bằng cho các bạn."
      },
      {
        "text": "Cho em trình bày tối đa một phút rồi mời các bạn khác bổ sung, nhằm giữ hứng thú nhưng giới hạn thời gian.",
        "explanation": "Tôn trọng tiếng nói học sinh, nhưng dễ củng cố hành vi chen ngang nếu không có quy tắc nhất quán."
      },
      {
        "text": "Giao em tổng hợp câu hỏi của lớp, đồng thời nhắc rõ quy tắc giơ tay và phân phối lượt phát biểu.",
        "explanation": "Biến năng lượng thành nhiệm vụ tích cực, nhưng phải tránh vô tình thưởng cho hành vi ngắt lời."
      }
    ],
    "best": 0,
    "steps": [
      "Ghi nhận: “Cô thấy em có nhiều câu hỏi muốn chia sẻ”.",
      "Nhắc quy tắc giơ tay, chờ lượt và tôn trọng thời gian của bạn.",
      "Mời em ghi câu hỏi ngoài chủ đề vào giấy hoặc khu vực câu hỏi chờ.",
      "Dành thời điểm trả lời; khen khi em chờ lượt và trao đổi riêng nếu vẫn lặp lại."
    ],
    "principles": [
      "Giao tiếp tôn trọng",
      "Bảo đảm cơ hội tham gia bình đẳng"
    ],
    "do": [
      "Phân lượt phát biểu",
      "lưu câu hỏi để trả lời"
    ],
    "avoid": [
      "Cấm học sinh phát biểu",
      "để chen ngang kéo dài"
    ],
    "openQuestion": "Nếu em tiếp tục chen ngang sau khi đã thống nhất quy tắc, bạn sẽ điều chỉnh gì?",
    "why": "Giữ quyền hỏi và bảo đảm cơ hội phát biểu bình đẳng bằng quy tắc rõ ràng.",
    "limit": "Nếu câu hỏi liên quan trực tiếp nhiệm vụ, có thể giải đáp ngắn ngay.",
    "example": "“Em ghi lại câu hỏi giúp cô; phần hỏi đáp cô sẽ mời em trước.”",
    "image": "images/UX03.png"
  },
  {
    "id": "UX04",
    "group": "Giao tiếp và ứng xử sư phạm",
    "title": "Thu mình và từ chối chia sẻ",
    "description": "Trong hai tuần, một học sinh ít tương tác và thường ngồi một mình. Sau giờ học, giáo viên hỏi thăm, em đáp: “Em không muốn kể đâu ạ” rồi chuẩn bị rời đi. Chưa có dấu hiệu nguy hiểm trực tiếp, nhưng giáo viên lo em đang gặp khó khăn. Giáo viên cần tôn trọng quyền riêng tư mà vẫn duy trì cơ hội hỗ trợ.",
    "keywords": [
      "hai tuần",
      "không muốn kể",
      "chưa có dấu hiệu nguy hiểm trực tiếp"
    ],
    "options": [
      {
        "text": "Mời em ở lại thêm ít phút, giải thích rằng giáo viên muốn hiểu rõ để giúp, nhưng cho phép em dừng trao đổi bất cứ lúc nào.",
        "explanation": "Thể hiện quan tâm, nhưng mời ở lại có thể tạo áp lực dù có quyền dừng."
      },
      {
        "text": "Tôn trọng việc em chưa muốn kể, nêu kênh hỗ trợ sẵn có; quan sát và báo đầu mối phù hợp nếu xuất hiện dấu hiệu nguy cơ.",
        "explanation": "Tôn trọng quyền riêng tư, duy trì hỗ trợ và có ngưỡng chuyển tuyến khi xuất hiện nguy cơ."
      },
      {
        "text": "Đề nghị em có thể viết điều muốn chia sẻ vào giấy hoặc tin nhắn riêng nếu thấy dễ hơn, không yêu cầu phải nộp.",
        "explanation": "Mở thêm kênh giao tiếp hữu ích nếu hoàn toàn tự nguyện và bảo đảm riêng tư."
      }
    ],
    "best": 1,
    "steps": [
      "Nói: “Cô tôn trọng nếu em chưa muốn chia sẻ lúc này”.",
      "Nêu rõ người, thời điểm hoặc kênh em có thể tìm đến khi sẵn sàng.",
      "Quan sát kín đáo thay đổi đáng kể; không suy đoán hay lan truyền chuyện riêng.",
      "Nếu có dấu hiệu nguy cơ mất an toàn, liên hệ đầu mối bảo vệ học sinh theo quy trình và chỉ chia sẻ thông tin cần thiết."
    ],
    "principles": [
      "Tôn trọng quyền riêng tư",
      "Bảo vệ và hỗ trợ người học"
    ],
    "do": [
      "Mở kênh hỗ trợ tự nguyện",
      "theo dõi kín đáo"
    ],
    "avoid": [
      "Ép kể chuyện",
      "hứa giữ bí mật tuyệt đối khi có nguy cơ"
    ],
    "openQuestion": "Nếu hôm sau xuất hiện dấu hiệu em không an toàn, bạn sẽ liên hệ ai và chia sẻ thông tin đến mức nào?",
    "why": "Tôn trọng lời từ chối nhưng không bỏ mặc học sinh, có ngưỡng chuyển hỗ trợ khi có nguy cơ.",
    "limit": "Nếu có nguy cơ trực tiếp, cần kích hoạt quy trình bảo vệ học sinh, không chờ em tự chia sẻ.",
    "example": "“Cô tôn trọng nếu em chưa muốn nói. Khi cần, em có thể gặp cô hoặc người hỗ trợ của trường.”",
    "image": "images/UX04.png"
  }
];
