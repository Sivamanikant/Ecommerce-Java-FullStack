import React, { useState } from 'react';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('web');
  const [showAll, setShowAll] = useState(false);

  const categories = [
    { id: 'web', name: 'Java Fullstack' },
    { id: 'ml', name: 'Machine Learning & NLP' },
    { id: 'ui', name: 'UI/UX Design' }
  ];

  const allProjects = {
    web: [
       {
        title: "KitchenOwl",
        description: "An open-source smart grocery list and recipe manager that helps users plan meals, organize shopping lists, and store recipes. Supports real-time collaboration, offline access, and self-hosting for full data control.",
        image: "https://repository-images.githubusercontent.com/335558932/5e2cfdd4-f2cd-446c-892d-7e68250d8f58",
        technologies: ["Python", "Flask", "SQLAlchemy", "JWT", "Socket.IO", "Celery", "Vue.js", "HTML5", "CSS3", "Tailwind CSS", "Axios", "Docker", "RabbitMQ", "PostgreSQL"],
        liveLink: "https://kitchenowl.org",
        githubLink: "https://github.com/Sivamanikant/Kitchenowl"
      },
      {
        title: "MY YOUTUBE",
        description: "Not your regular YouTube CSS clone! A fully functional YouTube clone built with React JS & Tailwind — features real-time search with debouncing, live chat using API polling, and nested comments. Powered by the YouTube Data API.",
        image: "https://thf.bing.com/th/id/OIP.fH2ceYvvPVrVlOIjhDm2tQHaDt?w=342&h=175&c=7&r=0&o=7&cb=thfc1&dpr=1.3&pid=1.7&rm=3",
        technologies: ["React JS", "Tailwind CSS", "Youtube Data API","Live Chat"],
        liveLink: "https://my-tube-lyart.vercel.app/",
        githubLink: "https://github.com/Sivamanikant/My-Tube"
      },
      {
        title: "Hospital Management System",
        description: "A full-stack healthcare application built with Java Spring Boot and React to manage patient records, doctor schedules, and appointments. Implements secure role-based access, RESTful APIs, and a responsive UI for administrators, doctors, and patients. Designed for scalability with PostgreSQL/MySQL database integration and containerized deployment using Docker.",
        image: "https://existek.com/wp-content/uploads/2019/05/hospital-management-system-post-cover-image.jpg",
        technologies: ["Java", "Spring Boot", "Spring Security", "JPA/Hibernate", "JWT", "ModelMapper", "Lombok", "Oracle DB", "React.js", "JavaScript", "Axios", "Bootstrap", "HTML", "CSS", "REST APIs", "Maven", "JUnit"],
        liveLink: "https://hospital-management-system-eight-mu.vercel.app/",
        githubLink: "https://github.com/Sivamanikant/Hospital-Management-System"
      },
      {
        title: "Online E-Voting System",
        description: "E-Vox Voting System – A secure and user-friendly online voting platform designed to streamline elections.it features role-based access for voters and administrators, real-time vote tracking, and encryption to ensure confidentiality and integrity of votes. The system offers a responsive design for accessibility across devices and aims to make the electoral process transparent, efficient, and inclusive.",
        image: "data:image/webp;base64,UklGRnIXAABXRUJQVlA4IGYXAADwZwCdASpVAeoAPp1GnUulo6YhpjULGMATiWdu6fdDk4ge4IO/44xdwK7Du1fEai/pY+X4InnfI66F84n/C9WfiUdQ3zVean6Xd5w3of9xcNf/w/+L9G/il+T+0v0/82ntD25+NO/v16anfZH+m+3L6Ef0X/H8JfkRqF+tP8b9t/D+bV+5HqBe4X3Xz4/lv9z6JfZ/2APMLv3/vv/N9gv+if5T1i/8D/5f7n0GfTP/r9w39c/+x64P//9vn7d///3a/2ZD3fuEL435xuXWcfEHqQaXYX0b1UQGwqSKgPAm5jnxzKX+jzHt+oJb8pT3dih/Pvm3hVM50e0V5EnPOBnG8WFCeB86xY7Y7cXETeUNldPirop0whRvLAAXJG5gpiFWt7rIECApCkmv4W0cN5QZK1iJS9qsS0MXt8ow9GQrkN7HtQaL7PxxjWn6fs1KIYNYQ9oX+Q0dSmWzh63HeVY+BCbg+IR4qpqHblIt4vcubw9Rk3EIQXw+V5/z/zP3Wgma7VTXmbzoNPsfe6eWLy4zU56eZYcPZJRAp0vgxGW7J0qhhMXcNVJ4CWdDT7H3unlhylH1UIYSlmeACXCsy6eSocxgFNWbegZUfqSTGU9E6GKGMrPqV8PoNPsfe6TmvOhecv63XJHdtVeMKMWwMaFqmznKiJk9ZjghIrcY41+mvDYE2J/Apq0poLxfD6DTrGetviZS2Paf9EpyPxB+sXhvKN4XFzOFsWdDT7H3unli6+EZcA5/LDqcZc5bcBzEmtfH3unli+HeM2ghBs57u62GYrGbYZtjZQq4+1A3NhrS9sHKEC8vtQ/xf+18fe6eUu0A1J0PVdhXP1dYUJqSoaUewMRzPtXaIOxLAEYQwj+NwFg2Azaw+HWG25ckbSmFCFWi9hUKa6t4+908sXw+XxoRhbIgaIAxuDfbWdkP3ml8AEDb+UYwFrByFnQ0+x97p5YvfsCFxNN0Px8inu03oubjbvu/tzOgXw+aEWBXPx71n5r1gaN+9vx71n5r1r0NM2c6RkcNEs8OgO+boub58AYtfQnliWthXmrquXaAX7vScXT+mEkgzt8kuWN/asP3Hd9bE0Bvyfo/oRwRxmKF9ejonQnZYPvQ3gAA/p0mjXBSFWjYmygT0Nc02eiO4+zlYW8zegnH7fYXGaws2LNRRKilezHf0KTtwP+kmSM3H9FcZSN/lXbPQj6wX3SicyFfHVba+c3tm035Ojq7wA9dLVyAvKS4YNmZpAp0K9S+Kjx69iHGS3IC0/b74god5wHvxUM+zl++vv3xgysDev8lu6AEG7NBfsd5IWkkEW26s/yUJZEq4SNAgsBU7R5bbfBVa85VuAJOHjUJxMtoUU6z3OBl/biZlkwhXVcqrIvXRe+ASyBn3yKzfz7APAD0/wFhIkcZmpiy4OKrVSpt7QlkSYNZ6kx6KUdKoV6eHWofrtUx+dTOI0e0AYAANcNgAckAhq34OUFJtbK9QkDJXgrSoclumngO+aOqU8vNvFhjvDvNdnKuh6BqF5HdW0g+N9MCFq8Lb9emGuEj0NCNo8HulMx6ISP+4hi7FDfNW3pv3aYTA/Hg2QLjNqSqWA/wInpMLMHOCBTgAPV25S6z8bxcoadVrTca4+X01pNH39Fr+XciQGcKbdkx7ZKdPT8r7goNDmFVZthzgY9SDa5ElFBsgfWYzif+Jo+VISMi0XBeyT1Rp47tqvvVOiXrlkK8tW4RBs/E7V14fuJYtqnV2koHz3f2uO96qfHLdb43FD7gBordx06rwQ3MJhFeFN2tc5kklxCr9SVnujoW9gB94Gfn20P0bbfWYucwdnANmTF0Erlzz8QHTExwna+YsdqhsVlSSefbS6Q5ZN3BDcqv+fwiqU6WS2yjv0FY9TNQH/IQFmm9jbYnEsyrRSqV41XtIStc1M4aiDodUVqlhn1aHHy3I8QVMY7MRuEtFv/pQlM//cej/0hucH6+ytDSBtZwhWugJMqJHtJHchWBaz/8Yso1nnFJ3ykMNkng0VhBkGnyA3aFaehm0wtfUmUZhHngM3aYGRbYn/rVAgVE+Ngb/DFp0bLrUDL/P7b3KIRXy4i1JCU2ex7lZaXMZ5g4OTy1Sk5tmqjYL5rFfMUjaW/DdgLpJQgte5Tt75+kXcPsaOIuI1Mm03L8leZQ3/FtckKgek5/P0261h0596xokie9lrgBSBiJtbDJnN4ILAoFm8xPMsoxbIzB1XlD4s7MfZ6IAUWeR3HIF0TJLjh5f3js+bP1AP6XGRmnSbcQ1nzJp+JZ4l/dsKnJ3DwVvfrfUfkuEHeB+jk5d8CBsTBzqXMP26S10rkRhYWg6CUa2SwDBAAuii9oyfJpdYpX+fNduxxozZBKTLX7QFzoMskAANfYyCyQAaocYlXHGCmOE5BzKCUAb3NfDLNzk3yv/8Oq5i8groG50kspV3KAoA+LY1U0vlAB2rioYYRJecykFK8bawOJvmPg22NHm+AHlLYwQPOXM4zNH3H10ivCy7/Ad9U++MkMax6GoWHcKuFOOdpLbApYM8IoDZjQwLfFdnbc5y8uuI96ngd3tjeSWx+XRyyrM/AF1VCfuTYK7VXvGyKNdQr9AwSAb1+1vn6xieCA9Eouxahr3rVg2KNB63RHziyHsoV2gFxcc3+7Wt5ATzSRPQOuQEwD3TWdNBDaSGv4tVXhgHK4OsrdRd2TCMpZxlWOlqwWNubkT1dLu1lxezwedm29//NDRi/3BmC4yPg7GTHmHqf4l8pNchlLFLZkt19py6j23pcosI4picvReEwyiY4kf4rRdfwqJ0PubedU/bEk41OGfqhlRtE9hAAAA4KL0KBrxdcGjwwEKWHMQsDhAUok07g7NyBX0fRx0A+1MJQCLRG9/8rcL3QhOqoo6UYQF40R2ERLqruQBOuEqVl16H8stZA7q3VceTBZ1CABxVOFhQrN4CJoTwIifW1N1SVwfrtdhNFdS0E0p2OY4EWwEBjvThJhEV/XkQT2veUVA0DMy9YfhjGGN+V73tjjNLj1gsMWF3JwqFKu9Kzbyjp8jzs0Eh5684mvmxknErUpxeN6cOkeleqPPAIIU6L6eExqwGXGAWh2LDXBW6fKHRkv3urkVXsml4VDyr+P0hJvsvT4AAghW89F7842d6Fj3aUW6RjfGbzle3Fr/hj0GcMMK7k6ddiA4LPRsddevPvlsgAU2sIOQFkyK5MEAVSfs94APetfnh5IlxQ7t9gey6Ww4csLs7HV/eYFCtEZPCKFzKKbFSrT521cwO1OvX1qavwTXJprk9QR+ulnLObKhgn6eEkAAhPH4JEsu5cq+AMuoJTM6JjB30UqyE3A9m8KhqnHZD2K7ApzJh0fMshicRSD6coPbPOGIijbsSh71DCpFB9Yp6ExpxdpjpZkNSf93xfzNeA0P0QqRD9AgaonYYI9Yliz5z7/878NFzQm8Y7X3kFxb2abnzE2EcRsPbLf3E4oWixXENohvanw0ZafIK8yoS6xdd6KsSuqcxIgresd4OiVqFnoUga0qPBBsmKjdL0eNRwH3RqjQRXRs/EAGaLpHq+p6fO5uvnaxXIB/knjUPeBscZTvvae6M1RW9sJOCsZwGDvchzlF+b+CdF+FnfvdjaaTgQHrUuhxWhY742i2qivlhaZ8n7YGlCxrD6pCnFx6AcrYap6St4sHLKpsW12UOsLh2kMfsnPUXapEXFHg8hogkXEZbyI/Bi2VHvZJRF2UVmAB5pw0mML7GawWVycaZdNOP4DHewx+GjCoBvwu7Q6jKjutLRy/2tJM1JB1Ri01wB1EDM2PZSn1HduzYfOlqqW7Hj6fn29bGCbZnqKlFtKrFFYU9ZB5Ky0Z7EhvCXDrhThYWCWpnZqDtvd0rY0UAksd1jJugW8A41FNZ8tXdo+JMYsZbKbvLBmCzveGttjZesylgrzv/wfV4l89OrMWQjMrTK7MOfKvzpCqdEy9glLHZ3zawRvp2uJi6SteqC/3iNNTAZbG8zxyPJRHk5Bc6NNSbKI0oiMN7xetR2c9QbhzPX0t0TyVRSm51VxZ22kMb4W4gtdikfIEWCsu+0MREKS+O/Hs8ljVp3UbWpSAnKPutz2eN1yBeUbUsAzN/V3+8LWbA4gEeSTQ5H9q5wOGxrMTL5o5kyL17A4e+9pcYuoxnQIXwgqDvIZy/Z9exY8Ft/aDpiBLwAcbHpzG3HnyPHxdgAS4ecpy0u1tzQq3HGqk54TT5csZVQMZGJzH16ZvcU1r6816hfLsZMlYna3tZaLygaywtpFTHcBCo2D16eoHLZz9ikHd4DtrGwr61MQlnYqHZYOjxE4DqI2es7BZOcpMlMIaQ2+98aePVsaJ1lulVeA/zhJpZAADyfL5uJ83NWHnYOL6vkAMoj2LjqCOT+T51LTad8u7PnWJZr82q5ujytpajH5zLLDSofkyj8H2Lg5pJEJVNSi+yKA9pfDr5aXNZIY2vWI0ex2DgOuImTPnJgQZEzQY+jLvI8JItiqt2EDHf6hk26JtijCz7RWdk+LddGRKHbzaQbA3LUl5XNz/DVoG5Jv1kQfTI9E/2SYerwMzl6N9orF+fRZztVvicbkCNJbGcIPHOkolobGC1S3OlkLr6ND1fbmNE8Tne69gXLnvYur6Or0vJ+5sOohJKYepg6GvXngNJDAJcDYHac4tlT2w7dgqTu7d9inA/Ds0rlKKk4/ihKK4RaRxgJ1pBd7H6hQmvGJnY0ta0HzxBsMhx91RrFx/XyoOemdTovScCkufh/YdxfbiGtqs1rdaa01tSm8+4VoLdOh7plrocp2bBB88I/WqnVPEM9sMqnsBAAAipuwDqsHtX2vouEc7pL9pRJ321vgPfu0YvsUx+q3vO3PoBHqnG96/8+/403+UcmFUouMzk8pdxGyrqWesuFGftI//q2RQpyI8xN3g6oc8GfQoWrWROIpxqYR/bxvZ6BgWtCe+WdDZL1ZyGOv0VusJa3q4Va7nBKE3/70tjQzGysIRby+YlMSenZj01i18agLAxohKQ09MVPd/CUfmh3R5c4YYm35rGASnxawTDyJLGc5JxxVbp6KsSiy3fCPNkSRyBuIAAAANg1xxuNjpfQnvmDk4tMDgm5iZhwputIHX4mFHKsSKy1F88NL+FR3pDs3veLmKb9MrKIKbK9B8SnYnTYzYM/lD2G+rGNXfrsKsOj6pZ/rVrZwReNr74tsE3/HuRbWmWE+gm5XuaI9X2wexYmFeGImp9CjP3xX/K+MVEpYk+RmZafuRpCHkO5ufcwY+X/gse23ut3JT1Y4D8WHQ81Qzzf/gLOJ1sK7y9Q5fQKfFZHIKBFpdSsL/ieOcuhg6fbJy/P5fAWvMSPR9ifEexKz/kC2xNO2KfPaBzXp1xNl29tXi28T1KRU0fcY3Xr17EGXAafMGx87BJsOaumyzWR4dnHRCssIsgN0Om+hit+tCxfimgX2BCZFWCxROFJsj8hiehRTT8TVZF8l4bAVYk6e3CL/UXLJkToqXF++bTk4wP41b2nW57xoQ998C/s6Rk0BMNbmF5OPhdLge0NSvWOJcCLAnLM8skQ5k98PdxSxqxAtDBflSUuzpKGOhK++Zn4orG0QBCByA67xi21yXPjCl2b+Tov2IupOkamiDQoi2rND8nJmA0LEWZnSO9O/ojh1QWgMBebO9nlEO6vz/ql2x6mfI//E27hZFLsP4AQNj/EulU4ETtGghM8o9wDDsHzRSqEAXqhmZKopdEmhI4csgWkYJyuSZtsYqfFx94ihdSZSDLpiUM88CrPsuh1enYEaOLR8fcngxyogUm1cne7jj7tQvwijEHw4/+/MT6Yd90ratgNHZXiSHWHa3IkgjcSfQ2mv27UT9Z0Ab9zkwOCOe5A/BwxTFcHnhRcZb04cwaP4+XpUIk9kyXtJLqHve2HIPdsWCLvN1FL+Gi5Hwr8J0ua0/FA3zNbUUomrJjTeFWMVLACs8gnzzJlBD6fwFbyb3nrkfba7CFEzI6UBe/2rxd0bY6IiMTPuI8RDUZlD3j4xE5WGBClVssxfNHy5bkkch2LM9deGYejyeLENbcPv4B+jBJwYRJKjczCg5a72PWnGUBF7f4tQPFMTslv6RfFxu/ZjBcMEPFIoBwfNwZ7WgQF4tM4lLKojz5aG9tG5FZTGtBZ09x85WVCB73ZQlsFkZvWWsehDxkd1LTFgBqJDVuoEOLS3H0q/Fh4iYNVxDhGfwBRtMtW/drqH+dH8TqM0vKzj33lYu3eVgCGPmM0V3QOoyv01OZsdfXe+F/P4bo3mTiKRztTPT1KdDcf3jAtzl31wc39h95hg9Ho8vLYv9l7f99A7sTYVY1Nvrrjty8vdgcGUXl1QpeOfZyziV2/UXdv4h+WcblMCetwkGESGwn65CcafXRJZsb97t5SDA+ZAynngOCLF9wjoJwTP3c23DmbWkqFXyWRfUEOEynu1cS1E8DLr4tiU2Skjy8RjoZrGpe+I5acQMdt8nWvaK7QpyZv/g60/EHrk2AtIh06MxeOHZNhOItkwE0gAYURC3sOABrD2r3PbdUcTkS48qPqHjGQ8FiupvPBcKoLNnaB4OXLxChcn7UsRcAoFHNRNRspmeZ2plbrTZZN3XT77GIzVFUG86GjBfaNEE3HYNFidf0afLCHdllYu/vALcdxk24s6siz8r4lcGSBaHpE5e+EhbaDn44i7ploUzgrVvxEUKnzxFpiiZNz7z5DzHWMC9x4Cqf0VshdCCjzu/IRzC7fJUuycuZnPhEH97UL4F1EOHVIB8+bxFRQq+UXDh2zylM6xW9V3EIxf1OXy7D/T4UuYGwzFRJ+y5ksSPAtLlJ4pEkgSWiVjf89HFeCzj+Y08DyFdzHJtNxhWBCJ9SV7k/WHgQpk1HZDXox0lkVf4a2GNln/yR98iYlg+EAoAOIDdPmE8lVjFb+O1x1SBPz1sUl8BXhdzotlGGe78ygC1PEaZvLP9HYHg1MmQQZqkN/wQfl4tLnzqt5/JAe0dHrMXL7d6uM26l2pa0b1pGaSD/b88c66Nm5IcUC5obY5ifuMXlSNIWUj6TukMcNiUL3r+G/TAgSKY9/cotV2AcyK7BXT2aj3SpBP0q3PlW6fTNbewX09xAtwavRyHpsd47A8JuuAGXZU9DZMJFUt8sG76JNBYAgAOCAOtkVJiP6TZUQ2+muzwEd7BsdQ5D2zCXFa/ST5p1tqcALFmLJ86xA4QUX3+9VcTxf8xnEgYpUATOPpfJQKQVKj/+7uyxtKl71FiZeioHGA48HwH+B8rKNcL6PlchA1Gvy2Vluc3KsSyKJTqag3V3L4u/uOS90fehz7l/yAzy2LOyRyxgRldWNqqQ+e5sVhX5D4H4Vfrj4wqIhMPut+NMn9oEXpbXYAU0ZOHqdLYZWpf4OAxXZ6dBOeJYsHgm9e/yGLxqvdUEaAxM5U87rF6wqsBTEp/NeRAJN/v+n//r0MlcP+zphjWmwDWAVItA3lmhalR2TjwvFiMp25FQTsJtr5XgxzyFO+b7CnPyJcuCixy9FjFAX0oJYt2MFOtqPW6ZqWSFAXc1aLDtkXU1h22ffgNAZIiJ94ri6k6YX1ibZOcd4yn/YNhEUOg31ILgmUyF0iMfK482LDXmv5PRqxMfJq3hiuyRVV8EOZ5Uz1LeUkXC0/+szemACJl4W8TFpqwmWGJmQIji6aDTXrgxSNGXReKO0cPEYPLP/ecOwSfEmyE0ITZoBn9z/2mc3VuXuDHz2qD707IsN+GKUwEUJkLQDHnFFy7vD2ubQ+wSCQWqEJ48MvYhwkZLQVQ1H18O5jcFo+MMB8IoGBB5ALIu9wTi3qq28BJcPRdtHpDPxU+L1wIdIOjwddB2e+wegeGxPo8C5WPr7gx+egKSewW0rsIBpPRY+4fyiroTbXCXcrzrZOVmH7ejXvGM8mIIQm2GqkPmSvTgQPxTqLBI938JNOeIm8+CZYL098v+fAkMl+yQHK1+XGN6zO58MBSe6OEB+f31oAAA==",
        technologies: ["HTML5", "CSS3", "JavaScript(ES6+)", "PHP 8+", "MySQL", "Bootstrap", "JWT Authentication", "AES/RSA Encryption", "SSL/TLS", "Git", "Docker."],
        liveLink: "https://vercel.com/sivamanikants-projects/online-e-voting-system",
        githubLink: "https://github.com/Sivamanikant/Online-E-voting-System"
      },
    
    ],
    ml: [
      {
        title: "Drowsiness Detection",
        description: "A complete Flask + OpenCV-based real-time driver monitoring and alert system that detects drowsiness using webcam video. The system tracks eye closure, triggers alert sounds for safety, and optionally provides emergency handling using location and email notifications.",
        image: "https://thf.bing.com/th/id/OIP.GPrwTV4cEdVkRUHg0qMJkQHaEK?w=282&h=180&c=7&r=0&o=7&cb=thfc1&dpr=1.3&pid=1.7&rm=3",
        technologies: ["Python", "Flask", "OpenCV", "Haar Cascades", "HTML", "CSS", "JavaScript", "SMTP."],
        liveLink: "#",
        githubLink: "https://github.com/Sivamanikant/Drowsiness_Detection"
      },
      {
        title: "Safe Secure Sight",
        description: "This project is a symptom checker that uses a machine learning model to diagnose a disease based on the symptoms provided by the user. The project is built using Python and Flask.",
        image: "https://thf.bing.com/th/id/OIP.G1SNUgKQ6bkKq2RGmtTZ9QHaD4?w=317&h=180&c=7&r=0&o=7&cb=thfc1&dpr=1.3&pid=1.7&rm=3",
        technologies: ["Python", "scikit-learn", "NumPy", "Pandas", "Matplotlib"],
        liveLink: "https://safe-secure-sight.vercel.app/",
        githubLink: "https://github.com/Sivamanikant/SAFE-SECURE-SIGHT"
      },
      {
        title: "Automatic Citrus Fruit Detection",
        description: "This project aims to develop a machine learning model to detect diseases in citrus fruits using image phenotyping techniques. The model leverages Convolutional Neural Networks (CNN) for efficient and accurate classification of citrus fruit diseases..",
        image: "https://thf.bing.com/th/id/OIP.hoMfY6HhIsoeDbEiwxTbMAHaEi?w=276&h=180&c=7&r=0&o=7&cb=thfc1&dpr=1.3&pid=1.7&rm=3",
        technologies: ["Python", "TensorFlow/Keras", "OpenCV", "NumPy", "Pandas", "Matplotlib","Jupyter Notebook."],
        liveLink: "#",
        githubLink: "https://github.com/Sivamanikant/AUTOMATIC-CITRUS-FRUIT-DISEASE-DETECTION"
      },
  
    ],
   
  };

  const displayedProjects = showAll 
    ? allProjects[activeCategory]
    : allProjects[activeCategory].slice(0, 3);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            My Projects
          </h2>
          <div className="mt-4 h-1 w-20 bg-indigo-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Here are some of my recent works
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                setShowAll(false);
              }}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 ${
                activeCategory === category.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-4">
                    <a 
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-medium hover:bg-indigo-100 transition-colors duration-300"
                    >
                      Live Demo
                    </a>
                    <a 
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors duration-300"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        {allProjects[activeCategory].length > 3 && (
          <div className="text-center mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-3 bg-indigo-600 text-white rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors duration-300"
            >
              {showAll ? 'Show Less' : 'Show More'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects; 