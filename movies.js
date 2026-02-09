// Dữ liệu phim mẫu - Cập nhật mới nhất 2024
const movies = [{
        id: 0,
        title: "Thông tin sinh viên",
        year: 2024,
        genre: "Profile",
        rating: 10.0,
        duration: "Không giới hạn",
        description: "Họ và tên: Thái Minh Hùng\nMSSV: 231A010042\nLớp: GE04\nĐề tài: Website xem phim trực tuyến MovieHub với giao diện Responsive và Dark Mode.",
        image: "images/anh1.png", // Ảnh đại diện coding
        trailer: "#",
        cast: ["Thái Minh Hùng", "Giảng viên hướng dẫn"],
        director: "Sinh viên thực hiện"
    },
    {
        id: 1,
        title: "MAI",
        year: 2024,
        genre: "Tâm lý",
        rating: 9.1,
        duration: "2h 11m",
        description: "Câu chuyện về Mai, một người phụ nữ gần 40 tuổi, tình cờ gặp gỡ chàng nhạc công Dương kém cô 7 tuổi. Liệu định kiến xã hội có chia cắt họ?",
        image: "https://cdn-i2.congthuong.vn/stores/news_dataimages/2024/022024/21/20/c9d6830327328a6cd32320240221205830.jpg?rt=20240221205831",
        trailer: "https://www.youtube.com/embed/LzM-gN5B1Lk",
        cast: ["Phương Anh Đào", "Tuấn Trần", "Trấn Thành", "Hồng Đào"],
        director: "Trấn Thành"
    },
    {
        id: 2,
        title: "Dune: Part Two",
        year: 2024,
        genre: "Viễn tưởng",
        rating: 9.4,
        duration: "2h 46m",
        description: "Paul Atreides hợp tác với Chani và người Fremen để trả thù những kẻ đã hủy hoại gia đình mình, đồng thời ngăn chặn viễn cảnh tồi tệ của tương lai.",
        image: "https://www.studyphim.vn/system/movies/9598/thumbnails/original/Dune%20Part%20Two.jpg",
        trailer: "https://www.youtube.com/embed/Way9Dexny3w",
        cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Austin Butler"],
        director: "Denis Villeneuve"
    },
    {
        id: 3,
        title: "Đào, Phở và Piano",
        year: 2024,
        genre: "Lịch sử",
        rating: 8.9,
        duration: "1h 40m",
        description: "Bộ phim tái hiện không khí Hà Nội trong cuộc chiến 60 ngày đêm khói lửa (1946-1947), ca ngợi tinh thần yêu nước và lãng mạn của người Hà Nội.",
        image: "https://upload.wikimedia.org/wikipedia/vi/2/29/%C3%81p_ph%C3%ADch_%C4%90%C3%A0o%2C_ph%E1%BB%9F_v%C3%A0_piano.jpg",
        trailer: "https://www.youtube.com/embed/eqgZ_Yx7aEQ", // Trailer giả lập hoặc thay thế
        cast: ["Doãn Quốc Đam", "Cao Thùy Linh", "Trần Lực"],
        director: "Phi Tiến Sơn"
    },
    {
        id: 4,
        title: "Kung Fu Panda 4",
        year: 2024,
        genre: "Hoạt hình",
        rating: 8.0,
        duration: "1h 34m",
        description: "Po phải tìm kiếm và huấn luyện một Thần Long Đại Hiệp mới trong khi đối mặt với Tắc Kè Bông, một phù thủy có khả năng biến hình.",
        image: "https://upload.wikimedia.org/wikipedia/en/7/7f/Kung_Fu_Panda_4_poster.jpg",
        trailer: "https://www.youtube.com/embed/_inKs4eeHiI",
        cast: ["Jack Black", "Awkwafina", "Viola Davis", "Dustin Hoffman"],
        director: "Mike Mitchell"
    },
    {
        id: 5,
        title: "Godzilla x Kong: The New Empire",
        year: 2024,
        genre: "Hành động",
        rating: 8.5,
        duration: "1h 55m",
        description: "Hai quái vật vĩ đại Godzilla và Kong phải hợp sức để chống lại một mối đe dọa cổ đại ẩn sâu trong Trái Đất, đe dọa sự tồn vong của cả hai loài.",
        image: "https://upload.wikimedia.org/wikipedia/en/b/be/Godzilla_x_kong_the_new_empire_poster.jpg",
        trailer: "https://www.youtube.com/embed/lV1OOlGwExM",
        cast: ["Rebecca Hall", "Brian Tyree Henry", "Dan Stevens"],
        director: "Adam Wingard"
    },
    {
        id: 6,
        title: "Exhuma: Quật Mộ Trùng Ma",
        year: 2024,
        genre: "Kinh dị",
        rating: 8.8,
        duration: "2h 14m",
        description: "Hai pháp sư, một thầy phong thủy và một người làm nghề tang lễ vướng vào những sự kiện kỳ quái khi di dời một ngôi mộ bí ẩn.",
        image: "https://static2.vieon.vn/vieplay-image/poster_v4/2025/05/23/z1i758tc_660x946-quatmotrungma.png",
        trailer: "https://www.youtube.com/embed/M3jM-n4u-4I",
        cast: ["Choi Min-sik", "Kim Go-eun", "Yoo Hae-jin", "Lee Do-hyun"],
        director: "Jang Jae-hyun"
    },
    {
        id: 7,
        title: "Oppenheimer",
        year: 2023,
        genre: "Tâm lý",
        rating: 9.5,
        duration: "3h 0m",
        description: "Câu chuyện về J. Robert Oppenheimer, cha đẻ của bom nguyên tử, và những dằn vặt lương tâm trong quá trình phát triển dự án Manhattan.",
        image: "https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
        trailer: "https://www.youtube.com/embed/uYPbbksJxIg",
        cast: ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr."],
        director: "Christopher Nolan"
    },
    {
        id: 8,
        title: "Spider-Man: Across the Spider-Verse",
        year: 2023,
        genre: "Hoạt hình",
        rating: 9.3,
        duration: "2h 20m",
        description: "Miles Morales du hành qua Đa vũ trụ và gặp gỡ một nhóm Người Nhện chịu trách nhiệm bảo vệ sự tồn tại của nó.",
        image: "https://upload.wikimedia.org/wikipedia/en/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg",
        trailer: "https://www.youtube.com/embed/cqGjhVJWtEg",
        cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac"],
        director: "Joaquim Dos Santos"
    },
    {
        id: 9,
        title: "Lật Mặt 7: Một Điều Ước",
        year: 2024,
        genre: "Tình cảm",
        rating: 8.7,
        duration: "2h 18m",
        description: "Câu chuyện cảm động về bà Hai và 5 người con. Khi bà gặp nạn, ai sẽ là người chăm sóc mẹ? Một bức tranh hiện thực về gia đình Việt Nam.",
        image: "https://phapluatxahoi.kinhtedothi.vn/stores/news_dataimages/2024/062024/02/11/e818fc8748bbf918707ddac04d8024ef.jpg?rt=20240602110851",
        trailer: "https://www.youtube.com/embed/k4JgJd-TkGg", // Placeholder link
        cast: ["Thanh Hiền", "Trương Minh Cường", "Đinh Y Nhung", "Quách Ngọc Tuyên"],
        director: "Lý Hải"
    },
    {
        id: 10,
        title: "John Wick: Chapter 4",
        year: 2023,
        genre: "Hành động",
        rating: 9.0,
        duration: "2h 49m",
        description: "John Wick khám phá ra con đường để đánh bại High Table. Nhưng trước khi có tự do, anh phải đối mặt với một kẻ thù mới đầy quyền lực.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRleuXBGj8O-XBlSBWxLZVxr4sXsh8IjzfPYQ&s",
        trailer: "https://www.youtube.com/embed/qEVUtrk8_B4",
        cast: ["Keanu Reeves", "Donnie Yen", "Bill Skarsgård"],
        director: "Chad Stahelski"
    },
    {
        id: 11,
        title: "Avatar: The Way of Water",
        year: 2022,
        genre: "Viễn tưởng",
        rating: 8.8,
        duration: "3h 12m",
        description: "Jake Sully sống cùng gia đình mới của mình trên hành tinh Pandora. Một mối đe dọa quen thuộc quay trở lại để hoàn thành những gì đã bắt đầu.",
        image: "https://upload.wikimedia.org/wikipedia/en/5/54/Avatar_The_Way_of_Water_poster.jpg",
        trailer: "https://www.youtube.com/embed/d9MyqFCDqns",
        cast: ["Sam Worthington", "Zoe Saldana", "Sigourney Weaver"],
        director: "James Cameron"
    },
    {
        id: 12,
        title: "Inside Out 2",
        year: 2024,
        genre: "Hoạt hình",
        rating: 8.6,
        duration: "1h 40m",
        description: "Trở lại tâm trí của cô bé Riley khi bước vào tuổi dậy thì, với sự xuất hiện của những cảm xúc mới toanh như Lo Âu, Ghen Tị.",
        image: "https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg",
        trailer: "https://www.youtube.com/embed/LEjhY15eCx0",
        cast: ["Amy Poehler", "Maya Hawke", "Kensington Tallman"],
        director: "Kelsey Mann"
    },
    {
        id: 13,
        title: "Quỷ Cẩu",
        year: 2023,
        genre: "Kinh dị",
        rating: 7.9,
        duration: "1h 42m",
        description: "Bộ phim kinh dị dựa trên truyền thuyết dân gian Việt Nam về loài chó quỷ. Gia đình làm nghề mổ chó phải đối mặt với nghiệp báo.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp_8zPm54cxxaVYdPMfLcVV_WlXh-fUwjYjw&s",
        trailer: "https://www.youtube.com/embed/Qwb0G8wZq2M", // Placeholder
        cast: ["Quang Tuấn", "NSND Kim Xuân", "Vân Dung"],
        director: "Lưu Thành Luân"
    },
    {
        id: 14,
        title: "Gặp Lại Chị Bầu",
        year: 2024,
        genre: "Hài",
        rating: 7.5,
        duration: "1h 50m",
        description: "Phúc, một thanh niên trẻ vô tình xuyên không về quá khứ và gặp gỡ Huyền. Anh nhận ra những bí mật về gia đình mình.",
        image: "https://iguov8nhvyobj.vcdn.cloud/media/catalog/product/cache/1/image/c5f0a1eff4c394a251036189ccddaacd/4/7/470wx700h_5_.jpg",
        trailer: "https://www.youtube.com/embed/8JqJ7X8Qz2M", // Placeholder
        cast: ["Anh Tú", "Diệu Nhi", "Ngọc Phước"],
        director: "Nhất Trung"
    },
    {
        id: 15,
        title: "Fast X",
        year: 2023,
        genre: "Hành động",
        rating: 7.8,
        duration: "2h 21m",
        description: "Dom Toretto và gia đình bị Dante Reyes, con trai của ông trùm ma túy Hernan Reyes, nhắm đến để trả thù.",
        image: "https://upload.wikimedia.org/wikipedia/vi/2/22/Fast_X_VN_poster.jpg",
        trailer: "https://www.youtube.com/embed/32RAq6JzY-w",
        cast: ["Vin Diesel", "Jason Momoa", "Michelle Rodriguez"],
        director: "Louis Leterrier"
    }
];

// Dữ liệu thể loại - Cập nhật tự động theo danh sách phim
const genres = ["Tất cả", "Hành động", "Viễn tưởng", "Tâm lý", "Hài", "Kinh dị", "Tình cảm", "Lịch sử", "Hoạt hình"];