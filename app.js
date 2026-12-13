const serviceData = {
  indoor: {
    title: 'Indoor Spatial Intelligence Solutions',
    items: [
      { 
        title: 'Indoor Wayfinding Map Maintenance', 
        desc: 'Continuous updates, verification, and maintenance of digital indoor maps for precise navigation in airports, hospitals, and corporate campuses.',
        img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'GeoJSON Data Processing & Management', 
        desc: 'Structuring, converting, and optimizing spatial vector data for seamless rendering and querying.',
        img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'Venue Graphic Asset Integration & Maintenance', 
        desc: 'Integrating floor plans, POIs, and custom graphical assets into spatial applications.',
        img: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'GIS Data Conversion & Format Standardization', 
        desc: 'Standardizing disparate geospatial formats into production-ready spatial intelligence pipelines.',
        img: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  cloud: {
    title: 'Cloud Solutions',
    items: [
      { 
        title: 'AWS Infrastructure Services', 
        desc: 'Architecting, deploying, and managing robust AWS cloud environments for high availability and performance.',
        img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'Microsoft Azure Services', 
        desc: 'Enterprise-grade cloud orchestration, migration, and management on Microsoft Azure.',
        img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  monitoring: {
    title: 'Monitoring & Ticketing Solutions',
    items: [
      { 
        title: 'Splunk Integration for Real-Time Monitoring', 
        desc: 'Setting up advanced dashboards, logs indexing, and real-time observability pipelines.',
        img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'Agile Workflow Management with JIRA', 
        desc: 'Configuring custom boards, workflows, and issue tracking automation in JIRA.',
        img: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'ServiceNOW Ticketing System Automation', 
        desc: 'Automating IT service management, incident routing, and request workflows in ServiceNOW.',
        img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  agile: {
    title: 'Agile Delivery Framework',
    items: [
      { 
        title: 'Incremental Project Planning', 
        desc: 'Breaking down complex enterprise roadmaps into actionable, milestone-driven sprints.',
        img: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'Sprint Planning & Execution', 
        desc: 'Facilitating rigorous sprint planning sessions and maintaining velocity tracking.',
        img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'Daily Standups & Coordination', 
        desc: 'Streamlining cross-functional alignment and unblocking development teams.',
        img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'Sprint Reviews & Retrospectives', 
        desc: 'Evaluating deliverables and continuously refining engineering processes.',
        img: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80'
      }
    ]
  },
  security: {
    title: 'Security & Compliance Benefits',
    items: [
      { 
        title: 'Scalable, Secure Cloud Architecture', 
        desc: 'Designing zero-trust, resilient cloud perimeters adhering to global security benchmarks.',
        img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'End-to-End Data Encryption Compliance', 
        desc: 'Implementing robust encryption protocols in transit and at rest for sensitive workloads.',
        img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80'
      },
      { 
        title: 'Backup & Recovery Without Third-Party Tools', 
        desc: 'Automated native snapshotting, replication, and disaster recovery architectures.',
        img: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80'
      }
    ]
  }
};

function selectServiceTab(key) {
  const data = serviceData[key];
  const serviceTitle = document.getElementById('service-title');
  const serviceGrid = document.getElementById('service-grid');
  
  if (data && serviceTitle && serviceGrid) {
    serviceTitle.textContent = data.title;
    serviceGrid.innerHTML = data.items.map(item => `
      <div class="sub-service-box">
        <div class="sub-service-img">
          <img src="${item.img}" alt="${item.title}" />
        </div>
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
    `).join('');
  }

  document.querySelectorAll('.service-tab-btn').forEach(btn => {
    if (btn.getAttribute('data-tab') === key) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  // Lenovo CES Style Banner Slider Logic (Services)
  const track = document.querySelector('.lenovo-slides-track');
  const slides = document.querySelectorAll('.lenovo-slide');
  const prevBtn = document.querySelector('.lenovo-prev-btn');
  const nextBtn = document.querySelector('.lenovo-next-btn');
  const progressBar = document.querySelector('.lenovo-progress-bar');
  const currentSlideEl = document.querySelector('.current-slide');

  if (track && slides.length > 0 && prevBtn && nextBtn) {
    let currentIndex = 0;
    const totalSlides = slides.length;

    function updateSlider(index) {
      if (index < 0) {
        currentIndex = totalSlides - 1;
      } else if (index >= totalSlides) {
        currentIndex = 0;
      } else {
        currentIndex = index;
      }

      track.style.transform = `translateX(-${currentIndex * 100}%)`;

      if (currentSlideEl) {
        currentSlideEl.textContent = currentIndex + 1;
      }

      if (progressBar) {
        const progressPercent = ((currentIndex + 1) / totalSlides) * 100;
        progressBar.style.width = `${progressPercent}%`;
      }
    }

    prevBtn.addEventListener('click', () => {
      updateSlider(currentIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
      updateSlider(currentIndex + 1);
    });

    let slideInterval = setInterval(() => {
      updateSlider(currentIndex + 1);
    }, 6000);

    const sliderContainer = document.querySelector('.lenovo-slider-container');
    if (sliderContainer) {
      sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
      sliderContainer.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => {
          updateSlider(currentIndex + 1);
        }, 6000);
      });
    }
  }

  // Why Us Slideshow Logic
  const whyUsTrack = document.querySelector('.why-us-slides-track');
  const whyUsSlides = document.querySelectorAll('.why-us-slide');
  const whyUsPrev = document.querySelector('.why-us-prev-btn');
  const whyUsNext = document.querySelector('.why-us-next-btn');
  const whyUsBar = document.querySelector('.why-us-progress-bar');
  const whyUsCounter = document.querySelector('.why-us-current-slide');

  if (whyUsTrack && whyUsSlides.length > 0 && whyUsPrev && whyUsNext) {
    let whyUsIndex = 0;
    const whyUsTotal = whyUsSlides.length;

    function updateWhyUs(index) {
      if (index < 0) {
        whyUsIndex = whyUsTotal - 1;
      } else if (index >= whyUsTotal) {
        whyUsIndex = 0;
      } else {
        whyUsIndex = index;
      }

      whyUsTrack.style.transform = `translateX(-${whyUsIndex * 100}%)`;

      if (whyUsCounter) {
        whyUsCounter.textContent = whyUsIndex + 1;
      }

      if (whyUsBar) {
        const percent = ((whyUsIndex + 1) / whyUsTotal) * 100;
        whyUsBar.style.width = `${percent}%`;
      }
    }

    whyUsPrev.addEventListener('click', () => updateWhyUs(whyUsIndex - 1));
    whyUsNext.addEventListener('click', () => updateWhyUs(whyUsIndex + 1));

    let whyUsInterval = setInterval(() => {
      updateWhyUs(whyUsIndex + 1);
    }, 7000);

    const whyUsContainer = document.querySelector('.why-us-slider-container');
    if (whyUsContainer) {
      whyUsContainer.addEventListener('mouseenter', () => clearInterval(whyUsInterval));
      whyUsContainer.addEventListener('mouseleave', () => {
        whyUsInterval = setInterval(() => {
          updateWhyUs(whyUsIndex + 1);
        }, 7000);
      });
    }
  }

  // Services Page Tab Routing & Clicks
  const tabBtns = document.querySelectorAll('.service-tab-btn');
  if (tabBtns.length > 0) {
    const handleHash = () => {
      const href = window.location.href;
      const parts = href.split('#');
      const hash = parts.length > 1 ? parts[1].trim() : '';
      if (hash && serviceData[hash]) {
        selectServiceTab(hash);
      } else {
        selectServiceTab('indoor');
      }
    };

    handleHash();

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-tab');
        selectServiceTab(key);
        history.pushState(null, '', `#${key}`);
      });
    });

    window.addEventListener('hashchange', handleHash);
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contact-form-element');
  const contactSuccess = document.getElementById('contact-success');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.style.display = 'none';
      if (contactSuccess) {
        contactSuccess.style.display = 'block';
      }
    });
  }
});
