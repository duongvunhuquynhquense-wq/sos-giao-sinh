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
        "text": "Dừng bài một phút, mời em giải thích lý do trước lớp rồi thống nhất lại quy tắc chung.",
        "explanation": "Làm rõ sự việc ngay, nhưng dễ kéo cả lớp vào tranh luận và làm em mất thể diện."
      },
      {
        "text": "Ghi nhận việc em có thể đang hỏi bài, yêu cầu tạm dừng trao đổi; tiếp tục giảng và kiểm tra riêng sau phần hướng dẫn.",
        "explanation": "Giữ nhịp tiết học, xử lý hành vi trước mắt và vẫn dành cơ hội xác minh nhu cầu học tập."
      },
      {
        "text": "Cho hai em thêm một phút trao đổi vì có thể đang hỗ trợ nhau, sau đó nhắc cả lớp tập trung.",
        "explanation": "Tôn trọng nhu cầu hỏi bài nhưng tạo ngoại lệ chưa kiểm chứng, có thể khiến lớp hiểu sai quy tắc."
      }
    ],
    "best": 1,
    "steps": [
      "Đến gần, nhắc: “Hai em tạm dừng trao đổi và theo dõi phần này nhé”.",
      "Nếu em phản ứng, ghi nhận: “Cô sẽ hỗ trợ câu hỏi của em sau phần hướng dẫn”.",
      "Tiếp tục dạy; sau giờ hỏi riêng điều em chưa hiểu.",
      "Nếu tái diễn, thống nhất cách hỏi bài và theo dõi."
    ],
    "principles": [
      "Kỷ luật tích cực",
      "Tôn trọng nhân cách người học"
    ],
    "do": [
      "Nhắc hành vi cụ thể",
      "cho cơ hội giải thích"
    ],
    "avoid": [
      "Tranh cãi trước lớp",
      "quy kết học sinh chống đối"
    ],
    "openQuestion": "Nếu em tiếp tục nói “Cô không công bằng” trước lớp, bạn sẽ đáp một câu gì để hạ nhiệt?",
    "image": "images/QL01.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Yêu cầu em cất điện thoại, giải thích lại thuật ngữ cho cả lớp và nhắc quy tắc xin phép dùng thiết bị.",
        "explanation": "Giữ quy tắc thống nhất, đồng thời giải quyết nhu cầu học tập có thể có thật; cần xác minh thêm nếu nghi ngờ vi phạm."
      },
      {
        "text": "Cho em tiếp tục tra cứu trong hai phút, sau đó hỏi cả lớp có cần hỗ trợ tương tự không.",
        "explanation": "Có vẻ linh hoạt nhưng cho phép sử dụng thiết bị khi chưa thống nhất, khó bảo đảm công bằng."
      },
      {
        "text": "Tạm giữ điện thoại đến cuối giờ theo nội quy, sau đó giải thích riêng lý do xử lý.",
        "explanation": "Có thể phù hợp nếu nội quy cho phép và đã xác minh vi phạm, nhưng áp dụng ngay dễ quá mức."
      }
    ],
    "best": 0,
    "steps": [
      "Tiếp cận kín đáo, hỏi mục đích sử dụng.",
      "Nhắc quy định và yêu cầu khóa, cất điện thoại.",
      "Nếu cần tra cứu, chỉ cách xin phép hoặc dùng tài liệu thay thế.",
      "Nếu lặp lại, ghi nhận và xử lý theo nội quy."
    ],
    "principles": [
      "Công bằng trong quản lý lớp",
      "Bảo vệ quyền riêng tư"
    ],
    "do": [
      "Nêu quy tắc rõ",
      "kiểm tra nhu cầu học tập"
    ],
    "avoid": [
      "Tự ý xem tin nhắn",
      "thu giữ ngoài quy định"
    ],
    "openQuestion": "Nếu lớp thường xuyên cần tra cứu thuật ngữ, bạn sẽ thay đổi quy định sử dụng thiết bị ra sao?",
    "image": "images/QL02.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Dùng tín hiệu tập trung, giao vai trò và sản phẩm cụ thể, rút ngắn thời gian thảo luận còn lại.",
        "explanation": "Tác động vào nguyên nhân tổ chức thiếu rõ ràng, vẫn giữ mục tiêu hợp tác trong thời gian còn lại."
      },
      {
        "text": "Dừng hoạt động nhóm, chuyển sang hỏi đáp cả lớp để chắc chắn hoàn thành nội dung.",
        "explanation": "Giúp kiểm soát thời gian nhưng từ bỏ mục tiêu luyện hợp tác dù chưa thử điều chỉnh cách tổ chức."
      },
      {
        "text": "Yêu cầu nhóm trưởng tự ổn định nhóm, giáo viên chỉ hỗ trợ những nhóm giơ tay cần giúp.",
        "explanation": "Khuyến khích tự quản nhưng nhóm đang lúng túng có thể tiếp tục chậm nếu không có chỉ dẫn chung."
      }
    ],
    "best": 0,
    "steps": [
      "Dùng tín hiệu tập trung đã quy ước.",
      "Nêu lại đầu ra và thời gian bằng hai câu ngắn.",
      "Giao vai trò điều phối, ghi chép, trình bày.",
      "Sau một phút, kiểm tra nhóm đã bắt đầu chưa."
    ],
    "principles": [
      "Tổ chức hoạt động học tập rõ mục tiêu",
      "Quản lý lớp học tích cực"
    ],
    "do": [
      "Chỉ dẫn ngắn",
      "giao vai và thời hạn"
    ],
    "avoid": [
      "Chỉ trách học sinh",
      "hủy hoạt động quá sớm"
    ],
    "openQuestion": "Nếu sau hai phút vẫn có nhóm chưa bắt đầu, bạn sẽ hỗ trợ nhóm đó bằng cách nào?",
    "image": "images/QL03.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Cho em vào yên lặng, ghi nhận thời điểm đến và áp dụng quy định kiểm tra; hỏi rõ nguyên nhân sau giờ.",
        "explanation": "Ít gián đoạn, chưa kết luận lỗi và bảo đảm quy trình; cách tính thời gian phải theo quy định thực tế."
      },
      {
        "text": "Cho em làm bù đủ 15 phút ngay sau khi các bạn nộp bài để bảo đảm cơ hội như nhau.",
        "explanation": "Có thiện chí công bằng nhưng chưa chắc phù hợp lịch học và quy chế kiểm tra của trường."
      },
      {
        "text": "Mời em đợi ngoài cửa vài phút để lớp ổn định rồi giải quyết việc kiểm tra.",
        "explanation": "Tránh làm phiền lớp trước mắt nhưng có thể khiến học sinh mất thêm thời gian làm bài không cần thiết."
      }
    ],
    "best": 0,
    "steps": [
      "Hướng dẫn em vào vị trí yên lặng.",
      "Áp dụng quy định kiểm tra đối với người đến muộn.",
      "Sau bài kiểm tra, hỏi riêng nguyên nhân.",
      "Nếu tái diễn, phối hợp giáo viên chủ nhiệm để hỗ trợ."
    ],
    "principles": [
      "Công bằng và nhất quán",
      "Tôn trọng hoàn cảnh cá nhân"
    ],
    "do": [
      "Giữ kín lý do cá nhân",
      "áp dụng quy định"
    ],
    "avoid": [
      "Bêu tên",
      "tự ý đặt hình phạt"
    ],
    "openQuestion": "Nếu nội quy không cho làm bù thời gian, bạn sẽ giải thích quyết định với học sinh thế nào?",
    "image": "images/QL04.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Nêu giả thuyết có điều kiện, mời lớp suy luận rồi cùng kiểm tra tài liệu sau giờ.",
        "explanation": "Khuyến khích tư duy nhưng dễ khiến giả thuyết bị hiểu nhầm thành kiến thức đã xác nhận nếu không kiểm soát tốt."
      },
      {
        "text": "Ghi nhận câu hỏi, nói rõ phần chưa chắc chắn, hẹn trả lời bằng nguồn đáng tin cậy và quay lại nhiệm vụ chính.",
        "explanation": "Minh bạch giới hạn kiến thức, giữ mạch bài và cam kết kiểm chứng; cần thực hiện lời hẹn."
      },
      {
        "text": "Dành năm phút tra cứu nhanh trên điện thoại ngay trước lớp để trả lời đầy đủ.",
        "explanation": "Có tinh thần kiểm chứng nhưng dễ làm gián đoạn và nguồn tra cứu nhanh có thể chưa đủ tin cậy."
      }
    ],
    "best": 1,
    "steps": [
      "Ghi nhận giá trị của câu hỏi.",
      "Nêu điều đã biết và điều cần kiểm chứng.",
      "Ghi lại câu hỏi, hẹn thời điểm phản hồi.",
      "Tra cứu nguồn tin cậy và trả lời đúng hẹn."
    ],
    "principles": [
      "Trung thực khoa học",
      "Khuyến khích tư duy phản biện"
    ],
    "do": [
      "Ghi câu hỏi",
      "kiểm chứng nguồn"
    ],
    "avoid": [
      "Bịa đáp án",
      "chê câu hỏi"
    ],
    "openQuestion": "Nếu học sinh hỏi lại “Vậy cô cũng không biết ạ?”, bạn sẽ trả lời thế nào?",
    "image": "images/DH01.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Giao một ví dụ tương tự về nhà, chuyển sang nội dung mới để bảo đảm tiến độ.",
        "explanation": "Giữ kế hoạch nhưng có nguy cơ xây kiến thức mới trên hiểu nhầm chưa được giải quyết."
      },
      {
        "text": "Cho học sinh trao đổi cặp đôi về đáp án sai, sau đó mời một nhóm giải thích trước lớp.",
        "explanation": "Kích hoạt học sinh tự giải thích; nếu cả lớp cùng hiểu sai thì trao đổi cặp đôi có thể củng cố lỗi."
      },
      {
        "text": "Xác định điểm hiểu nhầm chung, đổi ví dụ minh họa và kiểm tra lại bằng một câu hỏi ngắn.",
        "explanation": "Dựa trên bằng chứng kiểm tra để điều chỉnh ngay, sau đó kiểm chứng lại mức hiểu bài."
      }
    ],
    "best": 2,
    "steps": [
      "Đặt một câu hỏi chẩn đoán lỗi chung.",
      "Giải thích lại bằng ví dụ gần gũi hoặc sơ đồ.",
      "Cho học sinh thử một câu tương tự.",
      "Dựa vào kết quả để quyết định chuyển bài hay bổ sung."
    ],
    "principles": [
      "Đánh giá thường xuyên vì sự tiến bộ",
      "Điều chỉnh dạy học theo phản hồi"
    ],
    "do": [
      "Kiểm tra mức hiểu bằng câu cụ thể",
      "đổi cách giải thích"
    ],
    "avoid": [
      "Coi im lặng là hiểu",
      "đổ lỗi học sinh"
    ],
    "openQuestion": "Nếu sau lần giải thích thứ hai vẫn còn một phần ba lớp trả lời sai, bạn sẽ làm gì tiếp?",
    "image": "images/DH02.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Ghi nhận sản phẩm, yêu cầu nhóm phân vai rõ hơn ở hoạt động tiếp theo.",
        "explanation": "Ít gián đoạn và tạo kế hoạch cải thiện, nhưng bỏ lỡ cơ hội tham gia của các bạn ngay lúc này."
      },
      {
        "text": "Dừng ngắn, chia lại nhiệm vụ nhỏ và mời từng thành viên giải thích một phần trước khi nộp.",
        "explanation": "Điều chỉnh cơ chế tham gia trong hoạt động hiện tại và kiểm tra trách nhiệm cá nhân."
      },
      {
        "text": "Để học sinh làm nhanh phụ trách phần khó, giao ba bạn còn lại trình bày kết quả cuối giờ.",
        "explanation": "Có phân vai nhưng vẫn có thể duy trì sự phụ thuộc vào một người trong khâu lập luận."
      }
    ],
    "best": 1,
    "steps": [
      "Quan sát ai đang làm gì, không suy đoán động cơ.",
      "Giao vai trò và phần việc phù hợp từng người.",
      "Đặt thời hạn và sản phẩm nhỏ cho mỗi vai.",
      "Mời các thành viên giải thích phần mình phụ trách."
    ],
    "principles": [
      "Học tập hợp tác",
      "Bảo đảm cơ hội tham gia"
    ],
    "do": [
      "Phân vai linh hoạt",
      "kiểm tra từng thành viên"
    ],
    "avoid": [
      "Đánh đồng ít nói với lười",
      "chỉ khen người làm nhanh"
    ],
    "openQuestion": "Nếu một bạn vẫn im lặng vì sợ nói sai, bạn sẽ giao nhiệm vụ vừa sức nào cho em?",
    "image": "images/DH03.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Ghi nhận cách hiểu mới và tạm cho điểm, sau giờ đối chiếu tiêu chí rồi thông báo lại.",
        "explanation": "Tránh kết luận vội nhưng thiếu phản hồi kịp thời và có thể khiến lớp hiểu rằng mọi lập luận đều được chấp nhận."
      },
      {
        "text": "Mời em giải thích ngắn, đối chiếu ngay với tiêu chí và dẫn chứng, công nhận phần hợp lý hoặc chỉ ra phần thiếu.",
        "explanation": "Minh bạch tiêu chí, tôn trọng lập luận và giúp cả lớp học cách đánh giá bằng chứng."
      },
      {
        "text": "Giữ đáp án mẫu cho thống nhất, nhưng cho em trao đổi riêng sau giờ để xem xét.",
        "explanation": "Dễ bảo đảm tiến độ nhưng đặt đáp án mẫu lên trên lập luận có căn cứ trước khi kiểm tra."
      }
    ],
    "best": 1,
    "steps": [
      "Nhắc lại ý học sinh để xác nhận đã hiểu.",
      "Mời em chỉ rõ dẫn chứng hoặc lập luận.",
      "Đối chiếu mục tiêu và tiêu chí đánh giá.",
      "Kết luận phần hợp lý, phần cần sửa; giải thích rõ."
    ],
    "principles": [
      "Đánh giá dựa trên tiêu chí",
      "Tôn trọng tư duy độc lập"
    ],
    "do": [
      "Yêu cầu căn cứ",
      "công khai tiêu chí"
    ],
    "avoid": [
      "Áp đặt đáp án",
      "thưởng điểm theo cảm tính"
    ],
    "openQuestion": "Nếu hai cách giải thích đều có căn cứ nhưng khác nhau về trọng tâm, bạn sẽ chấm thế nào?",
    "image": "images/DH04.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Nhắc lớp về thái độ tôn trọng, ghi nhận nỗ lực của em và cho phép em chọn trả lời sau hoặc nhờ bạn hỗ trợ.",
        "explanation": "Can thiệp vào hành vi cười nhạo, bảo vệ quyền lựa chọn của em và vẫn giữ nhịp lớp."
      },
      {
        "text": "Yêu cầu các bạn vừa cười xin lỗi ngay để khôi phục công bằng trước lớp.",
        "explanation": "Thể hiện yêu cầu tôn trọng nhưng việc xin lỗi công khai có thể khiến em bị chú ý thêm."
      },
      {
        "text": "Chuyển ngay sang học sinh khác, sau giờ mới hỏi thăm em để tránh gây chú ý.",
        "explanation": "Giảm chú ý trước mắt nhưng nếu không nhắc chuẩn mực lớp thì hành vi chế giễu có thể lặp lại."
      }
    ],
    "best": 0,
    "steps": [
      "Nhắc ngắn: “Lớp mình tôn trọng người đang trả lời”.",
      "Ghi nhận điểm đúng hoặc nỗ lực của em.",
      "Đưa gợi ý nhỏ, cho em quyền trả lời tiếp hoặc tạm dừng.",
      "Theo dõi, trao đổi riêng nếu em còn buồn."
    ],
    "principles": [
      "An toàn tâm lý trong lớp học",
      "Tôn trọng nhân cách người học"
    ],
    "do": [
      "Bảo vệ quyền được sai",
      "phản hồi cụ thể"
    ],
    "avoid": [
      "Chế giễu",
      "ép trả lời ngay"
    ],
    "openQuestion": "Nếu em nói “Em không muốn phát biểu nữa”, bạn sẽ đáp thế nào để không gây áp lực?",
    "image": "images/UX01.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Giải thích rằng giáo viên theo dõi toàn lớp, yêu cầu em nộp bài trước rồi sẽ kiểm tra phản ánh sau.",
        "explanation": "Có hướng kiểm tra nhưng cách khẳng định trước khi xem dữ liệu có thể khiến em cảm thấy bị bác bỏ."
      },
      {
        "text": "Ghi nhận thắc mắc, nhắc quy định áp dụng cho tất cả, hẹn kiểm tra danh sách và phản hồi công bằng sau hoạt động.",
        "explanation": "Không phủ nhận cảm nhận của học sinh, giữ quy tắc và cam kết xác minh bằng bằng chứng."
      },
      {
        "text": "Dành hai phút rà soát ngay danh sách nộp bài cùng lớp để chứng minh việc nhắc nhở không thiên vị.",
        "explanation": "Minh bạch tức thời nhưng dễ biến giờ học thành cuộc đối chất và làm lộ tình trạng cá nhân."
      }
    ],
    "best": 1,
    "steps": [
      "Nói: “Cô ghi nhận thắc mắc về sự công bằng”.",
      "Nhắc lại quy định nộp bài áp dụng cho cả lớp.",
      "Sau giờ, kiểm tra các trường hợp tương tự.",
      "Nếu có thiếu nhất quán, nhận lỗi và điều chỉnh công khai ở mức phù hợp."
    ],
    "principles": [
      "Công bằng và minh bạch",
      "Lắng nghe tích cực"
    ],
    "do": [
      "Kiểm tra bằng chứng",
      "sửa sai nếu có"
    ],
    "avoid": [
      "Phủ nhận cảm xúc",
      "trả đũa học sinh"
    ],
    "openQuestion": "Nếu kiểm tra xong thấy bạn ấy nói đúng, bạn sẽ sửa sai trước lớp như thế nào?",
    "image": "images/UX02.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Mời em ghi nhanh câu hỏi, thống nhất thời điểm giải đáp và nhắc tín hiệu xin lượt phát biểu áp dụng cho cả lớp.",
        "explanation": "Ghi nhận nhu cầu được nói nhưng thiết lập ranh giới rõ để nhiều học sinh có cơ hội tham gia."
      },
      {
        "text": "Cho em nói hết các ý đang nghĩ rồi mới tiếp tục, để không làm giảm hứng thú phát biểu.",
        "explanation": "Tôn trọng hứng thú cá nhân song có thể khuyến khích chen ngang và giảm thời gian của bạn khác."
      },
      {
        "text": "Giao em vai trò tổng hợp câu hỏi của lớp trong hoạt động, sau đó giáo viên trả lời cuối tiết.",
        "explanation": "Chuyển năng lượng thành nhiệm vụ hữu ích nhưng có thể vô tình thưởng cho hành vi chen ngang nếu không nêu quy tắc."
      }
    ],
    "best": 0,
    "steps": [
      "Ghi nhận: “Cô thấy em có nhiều điều muốn hỏi”.",
      "Nêu quy tắc giơ tay và chờ được mời.",
      "Dành một khoảng hỏi đáp ngắn, ghi câu hỏi ngoài chủ đề.",
      "Khen khi em chờ lượt; trao đổi riêng nếu tiếp diễn."
    ],
    "principles": [
      "Giao tiếp tôn trọng",
      "Bảo đảm cơ hội tham gia bình đẳng"
    ],
    "do": [
      "Đặt lượt phát biểu",
      "ghi nhận câu hỏi"
    ],
    "avoid": [
      "Cấm phát biểu",
      "để chen ngang kéo dài"
    ],
    "openQuestion": "Nếu em tiếp tục chen ngang sau khi đã thống nhất quy tắc, bạn sẽ điều chỉnh gì?",
    "image": "images/UX03.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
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
        "text": "Mời em ở lại thêm vài phút, giải thích rằng giáo viên cần hiểu rõ để giúp em.",
        "explanation": "Có thiện chí nhưng thúc ép chia sẻ khi em chưa sẵn sàng có thể làm giảm lòng tin."
      },
      {
        "text": "Tôn trọng lời từ chối, nói rõ em có thể tìm gặp khi sẵn sàng; quan sát và trao đổi với đầu mối hỗ trợ nếu xuất hiện dấu hiệu nguy cơ.",
        "explanation": "Tôn trọng quyền tự quyết, duy trì kênh hỗ trợ và xác định ngưỡng cần chuyển tuyến khi có nguy cơ."
      },
      {
        "text": "Đề nghị em viết điều đang lo ra giấy rồi nộp kín, không cần nói trực tiếp.",
        "explanation": "Cho thêm kênh biểu đạt nhưng vẫn tạo áp lực phải tiết lộ và cần làm rõ cách bảo mật thông tin."
      }
    ],
    "best": 1,
    "steps": [
      "Nói: “Cô tôn trọng nếu em chưa muốn chia sẻ”.",
      "Cho em biết thời điểm và người có thể tìm đến khi cần.",
      "Quan sát thay đổi trong học tập, quan hệ bạn bè.",
      "Nếu xuất hiện dấu hiệu mất an toàn, báo đầu mối hỗ trợ theo quy trình."
    ],
    "principles": [
      "Tôn trọng quyền riêng tư",
      "Bảo vệ và hỗ trợ người học"
    ],
    "do": [
      "Lắng nghe khi em sẵn sàng",
      "theo dõi kín đáo"
    ],
    "avoid": [
      "Ép kể chuyện",
      "hứa bí mật tuyệt đối"
    ],
    "openQuestion": "Nếu hôm sau xuất hiện dấu hiệu em không an toàn, bạn sẽ liên hệ ai và chia sẻ thông tin đến mức nào?",
    "image": "images/UX04.png",
    "source": "Cần đối chiếu giáo trình nghiệp vụ sư phạm, nội quy trường và ý kiến giảng viên",
    "status": "Bản biên tập – cần rà soát nghiệp vụ trước khi phát hành"
  }
];
