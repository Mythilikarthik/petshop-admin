import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import * as XLSX from 'xlsx';
import { Container, Row, Col, Card, Badge, Spinner, Breadcrumb } from 'react-bootstrap';
import excelFile from '../assets/chihuahua.xlsx';
import { Helmet } from 'react-helmet-async';
import PhoneRevealHtml from '../Components/PhoneRevealHtml';

export default function ChihuahuaPuppies() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [revealedPhones, setRevealedPhones] = useState({});
  
//   const formatPhoneNumbersInHtml = (htmlContent, currentRevealed = revealedPhones) => {
//   if (!htmlContent) return '';

//   const parser = new DOMParser();
//   const doc = parser.parseFromString(String(htmlContent), 'text/html');
//   let phoneIdx = 0;

//   const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT, null, false);
//   const textNodes = [];
//   let node;
//   while ((node = walker.nextNode())) {
//     const parentEl = node.parentElement;
//     if (
//       parentEl &&
//       (parentEl.closest('button.view-phone-btn') ||
//         parentEl.closest('.revealed-phone-text') ||
//         parentEl.closest('script, style'))
//     ) {
//       continue;
//     }
//     if (node.nodeValue && node.nodeValue.trim()) {
//       textNodes.push(node);
//     }
//   }

//   // Matches full phone numbers like:
//   // +91-82967-60720, +91 98451 08247, +91-80-2555-0422, 091672 09344, (080) 2555 0422
//   const phoneRegex =
//     /(?:\+91[\s-]*|\(?0\d{2,4}\)?[\s-]*|\b)\d{2,5}(?:[\s-]*\d{2,5}){1,3}/g;

//   textNodes.forEach((textNode) => {
//     const text = textNode.nodeValue;
//     phoneRegex.lastIndex = 0;

//     const frag = doc.createDocumentFragment();
//     let lastIndex = 0;
//     let matchedAny = false;
//     let match;

//     while ((match = phoneRegex.exec(text)) !== null) {
//       // Trim trailing spaces/hyphens and ensure there are at least 8 digits total
//       const rawMatch = match[0].replace(/[\s-]+$/, '');
//       const digitCount = (rawMatch.match(/\d/g) || []).length;
//       if (digitCount < 8) continue;

//       matchedAny = true;
//       const start = match.index;
//       const end = start + rawMatch.length;

//       if (start > lastIndex) {
//         frag.appendChild(doc.createTextNode(text.slice(lastIndex, start)));
//       }

//       const id = `phone_${phoneIdx++}`;
//       if (currentRevealed[id]) {
//         const span = doc.createElement('span');
//         span.className = 'revealed-phone-text';
//         span.textContent = rawMatch;
//         frag.appendChild(span);
//       } else {
//         const btn = doc.createElement('button');
//         btn.type = 'button';
//         btn.className = 'view-phone-btn';
//         btn.setAttribute('data-phone-id', id);
//         btn.setAttribute('data-phone', rawMatch);
//         btn.textContent = 'View Phone Number';
//         frag.appendChild(btn);
//       }

//       lastIndex = end;
//     }

//     if (!matchedAny) return;

//     if (lastIndex < text.length) {
//       frag.appendChild(doc.createTextNode(text.slice(lastIndex)));
//     }

//     textNode.parentNode.replaceChild(frag, textNode);
//   });

//   return doc.body.innerHTML;
// };
  
//   const handleRevealPhoneClick = (e, categoryName, locationName) => {
//     const btn = e.target.closest('.view-phone-btn');
//     if (!btn) return;
  
//     e.preventDefault();
//     e.stopPropagation();
  
//     const phoneId = btn.getAttribute('data-phone-id');
//     const phone = btn.getAttribute('data-phone');
//     if (!phoneId || !phone) return;
  
//     const cleanCategory = String(categoryName || '')
//       .toLowerCase()
//       .trim()
//       .replace(/[^a-z0-9]+/g, '_')
//       .replace(/^_+|_+$/g, '');
  
//     const cleanLocation = String(locationName || '')
//       .toLowerCase()
//       .trim()
//       .replace(/[^a-z0-9]+/g, '_')
//       .replace(/^_+|_+$/g, '');
  
//     const eventName = `${cleanCategory}_${cleanLocation}`;
  
//     if (typeof window !== 'undefined') {
//       if (typeof window.gtag === 'function') {
//         window.gtag('event', eventName, {
//           button_location: 'chihuahua_puppies',
//         });
//       } else if (Array.isArray(window.dataLayer)) {
//         window.dataLayer.push({
//           event: eventName,
//           button_location: 'chihuahua_puppies',
//         });
//       }
//     }
  
//     setRevealedPhones((prev) => ({
//       ...prev,
//       [phoneId]: phone,
//     }));
//   };

  // Route: /pet-shop/:areaName
  const { areaName } = useParams();
  const area = areaName;
//console.log(area);
  useEffect(() => {
    fetch(excelFile)
      .then((res) => res.arrayBuffer())
      .then((buffer) => {
        const workbook = XLSX.read(buffer, { type: 'buffer' });
        const firstSheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[firstSheetName];

        const parsedRows = XLSX.utils.sheet_to_json(sheet);
        setData(parsedRows);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading Excel file:', err);
        setLoading(false);
      });
  }, []);

  const createSlug = (text) => (text ? String(text).toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-') : '');

  const currentAreaData = data.find(
    (row) => createSlug(row.Areas) === createSlug(area)
  );
// console.log("Data", currentAreaData);
  // Dynamic Meta Title & Meta Description Setup
  // useEffect(() => {
  //   if (currentAreaData) {
  //     if (currentAreaData.Meta_title) {
  //       document.title = currentAreaData.Meta_title;
  //     }

  //     if (currentAreaData.Meta_desc) {
  //       let metaDescription = document.querySelector('meta[name="description"]');
  //       if (!metaDescription) {
  //         metaDescription = document.createElement('meta');
  //         metaDescription.setAttribute('name', 'description');
  //         document.head.appendChild(metaDescription);
  //       }
  //       metaDescription.setAttribute('content', currentAreaData.Meta_desc);
  //     }
  //   }
  // }, [currentAreaData]);

  if (loading) {
    return (
      <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100">
        <Spinner animation="border" style={{ color: '#ff4e00' }} />
        <p className="mt-3 fw-semibold">Loading city details...</p>
      </Container>
    );
  }
//console.log(areaName);
  if (!currentAreaData) {
    return (
      <Container className="py-5 text-center">
        <Card className="p-5 border-0 shadow-sm rounded-4">
          <h2 className="fw-bold text-dark">Area Not Found</h2>
          <p className="mb-0">We couldn't find any chihuahua puppies data for "{areaName}".</p>
        </Card>
      </Container>
    );
  }

  const formatDirectoryListings = (htmlContent) => {
    if (!htmlContent) return '';
    
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    const h2Tag = doc.querySelector('h2');
    
    if (h2Tag) {
      const originalCity = h2Tag.textContent.trim();
      h2Tag.textContent = `Featured service providers - ${originalCity}`;
    }
    
    return doc.body.innerHTML;
  };
  // Place this helper function outside or above your component
const renderFormattedContent = (content) => {
  if (!content) return { __html: '' };

  let htmlContent = String(content);

  // Regex to detect Markdown table patterns (| col1 | col2 |)
  const markdownTableRegex = /\|(.+)\|[\r\n]+\|[-:| ]+\|[\r\n]+((?:\|.+\|[\r\n]*)+)/g;

  htmlContent = htmlContent.replace(markdownTableRegex, (match, headerRow, bodyRows) => {
    // Parse headers
    const headers = headerRow
      .split('|')
      .map((h) => h.trim())
      .filter((h) => h.length > 0);

    const ths = headers.map((h) => `<th>${h}</th>`).join('');

    // Parse rows
    const rows = bodyRows
      .trim()
      .split('\n')
      .map((row) => {
        const cells = row
          .split('|')
          .map((c) => c.trim())
          .filter((c) => c.length > 0);

        if (cells.length === 0) return '';
        const tds = cells.map((c) => `<td>${c}</td>`).join('');
        return `<tr>${tds}</tr>`;
      })
      .join('');

    return `
      <div className="table-responsive">
        <table>
          <thead><tr>${ths}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  });

  return { __html: htmlContent };
};

  return (
    <>
    {/* {console.log(currentAreaData?.Meta_title)} */}
    <Helmet>
      <title>
        {currentAreaData?.title ||
          "Chihuahua puppies"}
      </title>
      <meta
        name="description"
        content={
          currentAreaData?.['meta desc'] ||
          "Chihuahua puppies"
        }
      />
    </Helmet>
    <div style={{ backgroundColor: '#fdfbfb', minHeight: '100vh', padding: '40px 0' }}>
      {/* Modern Custom Scoped Styles */}
      <style>{`
      .custom-breadcrumb .breadcrumb-item + .breadcrumb-item::before {
          color: #9ca3af;
        }
        .custom-breadcrumb a {
          color: #6b7280;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .custom-breadcrumb a:hover {
          color: #ff4e00;
        }
        .custom-breadcrumb .breadcrumb-item.active {
          color: #ff4e00;
          font-weight: 600;
        }

        /* Card Hover & Styling */
        .custom-card {
          border-radius: 20px !important;
          background: #ffffff;
          border: 1px solid rgba(0, 0, 0, 0.05) !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.05) !important;
          position: relative;
          overflow: hidden;
        }
        .custom-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -15px rgba(255, 78, 0, 0.12) !important;
          border-color: rgba(255, 78, 0, 0.2) !important;
        }
        /* Card Hover & Styling */
        .custom-card {
          border-radius: 20px !important;
          background: #ffffff;
          border: 1px solid rgba(0, 0, 0, 0.05) !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.05) !important;
          position: relative;
          overflow: hidden;
        }
        .custom-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -15px rgba(255, 78, 0, 0.12) !important;
          border-color: rgba(255, 78, 0, 0.2) !important;
        }
        
        /* Excel HTML Elements Custom Styling */
        .excel-content h2 {
          color: #111827;
          font-size: 1.3rem;
          font-weight: 800;
          margin-top: 0;
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .excel-content h2::before {
          content: '';
          display: inline-block;
          width: 4px;
          height: 1.2rem;
          background: #ff4e00;
          border-radius: 4px;
        }
        .excel-content.faq p strong {
          color: #111827;
          font-size: 1.05rem;
          font-weight: 700;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
          background: #fff5f0;
          padding: 8px 14px;
          border-radius: 8px;
          border-left: 3px solid #ff4e00;
        }
        .excel-content ul {
          list-style: disclosure-closed;
          padding-left: 1rem;
          margin-bottom: 0;
        }
        .excel-content ul li {
          position: relative;
          // padding-left: 1.75rem;
          margin-bottom: 0.85rem;
          // color: #4b5563;
          line-height: 1.6;
        }
        // .excel-content ul li::before {
        //   content: '✓';
        //   position: absolute;
        //   left: 0;
        //   top: 2px;
        //   display: flex;
        //   align-items: center;
        //   justify-content: center;
        //   width: 20px;
        //   height: 20px;
        //   background-color: #fff1eb;
        //   color: #ff4e00;
        //   font-size: 0.75rem;
        //   font-weight: 900;
        //   border-radius: 50%;
        // }
        .excel-content p {
          // color: #4b5563;
          line-height: 1.7;
          margin-bottom: 1rem;
          text-align: justify;
          text-justify: distribute;
        }
        .excel-content h3, .excel-content.faq strong {
  color: #111827;
  font-size: 1.05rem;
  font-weight: 700;
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
  background: #fff5f0;
  padding: 8px 14px;
  border-radius: 8px;
  border-left: 3px solid #ff4e00;
}
  .excel-content.faq strong {
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
  display: block;
      }
        /* Table Design */
        .excel-content table {
          width: 100%;
          margin: 1rem 0 0 0;
          border-collapse: separate;
          border-spacing: 0;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #f3f4f6;
        }
        .excel-content th {
          background-color: #fff5f0;
          color: #ff4e00;
          padding: 12px 16px;
          text-align: left;
          font-weight: 700;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .excel-content td {
          padding: 14px 16px;
          border-bottom: 1px solid #f3f4f6;
          color: #374151;
          background: #ffffff;
        }
        .excel-content tr:last-child td {
          border-bottom: none;
        }
      `}</style>

      <Container>
        {/* Breadcrumb Navigation */}
        <Row className="mb-3">
          <Col lg={12}>
            <Breadcrumb className="custom-breadcrumb">
              <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>
                Home
              </Breadcrumb.Item>
              <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/chihuahua-puppies-for-sale' }}>
                Chihuahua Puppies For Sale
              </Breadcrumb.Item>
              <Breadcrumb.Item active className='text-capitalize'>
                {currentAreaData.Areas || areaName}
              </Breadcrumb.Item>
            </Breadcrumb>
          </Col>
        </Row>
        {/* Hero Section */}
        <Row className="mb-5">
          <Col lg={12}>
            <div 
              className="" 
              // style={{
              //   background: 'linear-gradient(180deg, #fff5f0 0%, #ffffff 100%)',
              //   border: '1px solid #ffe8df'
              // }}
            >
              <Badge 
                style={{ backgroundColor: '#ff4e00' }} 
                className="px-3 py-2 text-uppercase mb-3 rounded-pill fw-bold shadow-sm"
              >
                {currentAreaData.Areas || 'Location'}
              </Badge>
              <h1 className="fw-extrabold text-dark mb-3 display-6" style={{ fontWeight: 800 }}>
                {currentAreaData.h1}
              </h1>
              <p className="text-justify">
                {currentAreaData.intro}
              </p>
            </div>
          </Col>
        </Row>

        {/* Content Cards Grid */}
        <Row className="g-4">
          {/* {currentAreaData['Directoty Listings'] && (
            <Col md={6} className="d-flex align-items-stretch">
              <Card className="custom-card w-100 p-4">
                <Card.Body 
                  className="excel-content p-0"
                  dangerouslySetInnerHTML={{ __html: currentAreaData['Directoty Listings'] }}
                />
              </Card>
            </Col>
          )} */}
          {currentAreaData['breeders list'] && (
  <Col md={12} className="d-flex align-items-stretch">
    <Card className="custom-card w-100 p-4">
      <Card.Body className="p-0">
        <PhoneRevealHtml
          html={renderFormattedContent(currentAreaData['breeders list']).__html}
          category="chihuahua_puppies"
          location={currentAreaData?.Areas || currentAreaData?.Area || area[0]}
        />
      </Card.Body>
    </Card>
  </Col>
)}

          {/* {currentAreaData['breeders list'] && (
            <Col md={12} className="d-flex align-items-stretch">
              <Card className="custom-card w-100 p-4">
                <Card.Body 
                    className="excel-content p-0"
                    onClick={(e) =>
                      handleRevealPhoneClick(e, 'chihuahua_puppies', currentAreaData?.Areas || currentAreaData?.Area || area[0])
                    }
                    dangerouslySetInnerHTML={{
                      __html: formatPhoneNumbersInHtml(
                        renderFormattedContent(currentAreaData['breeders list']).__html
                      ),
                    }}
                    />
              </Card>
            </Col>
          )} */}

          {/* {currentAreaData['Pricing & Commercial Data'] && (
            <Col md={12} className="d-flex align-items-stretch">
              <Card className="custom-card w-100 p-4">
                <Card.Body 
                  className="excel-content p-0"
                  dangerouslySetInnerHTML={{ __html: currentAreaData['Pricing & Commercial Data'] }}
                />
              </Card>
            </Col>
          )} */}
          {currentAreaData['Pricing & Commercial Data'] && (
  <Col md={12} className="d-flex align-items-stretch">
    <Card className="custom-card w-100 p-4">
      <Card.Body className="excel-content p-0">
        <h2 className="mb-3">Intro</h2>
        <div 
          dangerouslySetInnerHTML={{ __html: currentAreaData['Pricing & Commercial Data'] }} 
        />
      </Card.Body>
    </Card>
  </Col>
)}

          {currentAreaData['Health, Lineage & Legal Compliance'] && (
            <Col md={6} className="d-flex align-items-stretch">
                <Card className="custom-card w-100 p-4">
                <Card.Body 
                    className="excel-content p-0"
                    dangerouslySetInnerHTML={renderFormattedContent(currentAreaData['Health, Lineage & Legal Compliance'])}
                />
                </Card>
            </Col>
            )}

          {currentAreaData['Care guide & Maintenance Costs'] && (
            <Col md={6} className="d-flex align-items-stretch">
              <Card className="custom-card w-100 p-4">
                <Card.Body 
                  className="excel-content p-0"
                  dangerouslySetInnerHTML={{ __html: currentAreaData['Care guide & Maintenance Costs'] }}
                />
              </Card>
            </Col>
          )}

          {/* {currentAreaData['Pet Supplies & Pricing'] && (
            <Col md={12} className="d-flex align-items-stretch">
              <Card className="custom-card w-100 p-4">
                <Card.Body 
                  className="excel-content p-0"
                  dangerouslySetInnerHTML={renderFormattedContent(currentAreaData['Pet Supplies & Pricing'])}
                />
              </Card>
            </Col>
          )}

          {currentAreaData['Pet-Friendly Areas Near'] && (
            <Col md={12} className="d-flex align-items-stretch">
              <Card className="custom-card p-4">
                <Card.Body 
                  className="excel-content p-0"
                  dangerouslySetInnerHTML={renderFormattedContent(currentAreaData['Pet-Friendly Areas Near'])}
                />
              </Card>
            </Col>
          )} */}
          {/* {currentAreaData['After Boarding'] && (
            <Col md={6} className="d-flex align-items-stretch">
              <Card className="custom-card p-4">
                <Card.Body 
                  className="excel-content p-0"
                  dangerouslySetInnerHTML={{ __html: currentAreaData['After Boarding'] }}
                />
              </Card>
            </Col>
          )} */}

          {currentAreaData.FAQ && (
            <Col md={12}>
              <Card className="custom-card p-4">
                <Card.Body 
                  className="excel-content p-0 faq"
                  dangerouslySetInnerHTML={{ __html: currentAreaData.FAQ }}
                />
              </Card>
            </Col>
          )}
        </Row>
      </Container>
    </div>
    
    </>
  );
}