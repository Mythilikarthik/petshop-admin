// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { Container, Row, Col, Spinner, Alert, Modal } from "react-bootstrap";
// import { DiscussionEmbed } from "disqus-react";   // <-- ADD THIS
// import { Helmet } from "react-helmet-async";
// import { FaWhatsapp } from "react-icons/fa";

// const API_BASE =
//   process.env.NODE_ENV === "production"
//     ? process.env.REACT_APP_API_URL
//     : "http://localhost:5000";

// const BlogDetail = () => {
//   // const { id } = useParams();
//   const { slug } = useParams();
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [showGalleryModal, setShowGalleryModal] = useState(false);
//   const [selectedImage, setSelectedImage] = useState(null);

//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         // const res = await fetch(`${API_BASE}/api/blog/${id}`);
//         const res = await fetch(`${API_BASE}/api/blog/slug/${slug}`);
//         const data = await res.json();

//         if (!data.success) {
//           setError("Blog not found");
//         } else {
//           setBlog(data.blog);
//         }
//       } catch (err) {
//         console.log(err);
//         setError("Something went wrong");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBlog();
//   }, [slug]);

//   if (loading)
//     return (
//       <div className="text-center py-5">
//         <Spinner animation="border" />
//       </div>
//     );

//   if (error)
//     return (
//       <Container className="py-5">
//         <Alert variant="danger">{error}</Alert>
//       </Container>
//     );

//   // ---------------------------- DISQUS CONFIG ----------------------------
//   const disqusShortname = "pets-directory";
//   const disqusConfig = {
//     url: window.location.href,
//     identifier: blog?._id,
//     title: blog?.title,
//   };
//   // -----------------------------------------------------------------------

//   return (
//     <>
//     <Helmet>
//   <title>{blog.metaTitle}</title>

//   <meta
//     name="description"
//     content={blog.metaDescription || blog.excerpt}
//   />

//   <meta
//     name="keywords"
//     content={
//       Array.isArray(blog.metaKeyword)
//         ? blog.metaKeyword.join(", ")
//         : ""
//     }
//   />
// </Helmet>
//     <div className="blog-detail pb-5">
//       <div className="banner-section">
//         {blog.bannerImage && (
//           <Row className="mb-4">
//             <Col className="d-flex justify-content-center">
//               <img
//                 src={`${API_BASE}/${blog.bannerImage}`}
//                 alt={blog.title}
//                 className="img-responsive"
//               />
//             </Col>
//           </Row>
//         )}
//       </div>
//       <Container>
//         {/* Banner Image */}
        

//         <Row className="">
//           <Col md={12}>
//             {/* {new Date(blog.date).toLocaleDateString()} */}
//             {/* Author + Date */}
// {/* <div className="listing-type">
//           <span  className="">
//             By {blog.author} - {new Date(blog.date).toLocaleDateString("en-US", {
//                 month: "short",
//                 day: "2-digit",
//                 year: "numeric"
//             }).replace(" ", " ").replace(",", ",")}
//           </span>
//           </div> */}
           
//             {/* Title */}
//             <div className="title-section" style={{display: "flex", alignItems: "center", justifyContent: "space-between", }}>
//             <h1 className="mb-2">{blog.title}</h1>
//             <div className="whatsapp-sec" style={{width: "300px"}}>
//               <a 
//               href="https://wa.me/918870223852" 
//               target="_blank" 
//               rel="noopener noreferrer" 
//               className="sidebar-whatsapp-link" 
//               onClick={() => {
//                 if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
//                   window.gtag('event', 'whatsapp_click', {
//                     button_location: 'blog',
//                   });
//                 }
//               }}
//             >
//           <div className="sidebar-whatsapp">
//             <FaWhatsapp className="whatsapp-icon" /> 
//             <span>Chat with us on WhatsApp</span>
//           </div>
//         </a>
//             </div>
//             </div>

            

//             {/* Category */}

//             <div class="listing-category">
//               {blog.category?.length > 0 && (
//                 blog.category.map((c) => 
//                   <span class="service-tag tag-blue">{c.categoryName}</span>
//                 )           
//             )}
              
//             </div>
            

//             {/* Main Content */}
//             <div
//               className="mt-4 blog-content"
//               dangerouslySetInnerHTML={{ __html: blog.content }}
//             ></div>
            

//             {/* Excerpt */}
//             {/* <h5 className="mt-4 text-secondary">{blog.excerpt}</h5> */}
//             {blog.contentImage?.length > 0 && (
//               <div className="listing-gallery mt-4">
            
//                 <Row>
//                     <Col md={4} sm={6} xs={12} className="mb-3">
//                       <div
//                         className="gallery-item"
//                         onClick={() => {
//                           setShowGalleryModal(true);
//                         }}
//                       >
//                         <img
//                           src={`${API_BASE}/${blog.contentImage}`}
//                           alt={`${blog.title}`}
//                           className="gallery-img"
//                         />
//                       </div>
//                     </Col>
//                 </Row>
//               </div>
//             )}
            
//                     <Modal
//               show={showGalleryModal}
//               onHide={() => setShowGalleryModal(false)}
//               centered
//               size="lg"
//             >
//               <Modal.Body className="p-0">
//                 <img
//                   src={`${API_BASE}/${blog.contentImage}`}
//                   alt="Gallery preview"
//                   className="w-100"
//                   style={{ maxHeight: "80vh", objectFit: "contain" }}
//                 />
//               </Modal.Body>
//             </Modal>

           

            
//           </Col>
//           {/* <Col md={4}>
//           <a 
//           href="https://wa.me/918870223852" 
//           target="_blank" 
//           rel="noopener noreferrer" 
//           className="sidebar-whatsapp-link"
//         >
//           <div className="sidebar-whatsapp">
//             <FaWhatsapp className="whatsapp-icon" /> 
//             <span>Chat with us on WhatsApp</span>
//           </div>
//         </a>
//            ---------------- DISQUS COMMENT BOX ---------------- 
//             <div className=" bg-grey p-5">
//               <DiscussionEmbed shortname={disqusShortname} config={disqusConfig} />
//             </div>
//              ----------------------------------------------------- 
//           </Col> */}
//         </Row>
//       </Container>
//     </div>
//     </>
//   );
// };

// export default BlogDetail;



// with parapair
// import React, { useEffect, useMemo, useState } from "react";
// import { useParams } from "react-router-dom";
// import { Container, Row, Col, Spinner, Alert, Modal } from "react-bootstrap";
// import { DiscussionEmbed } from "disqus-react"; // <-- ADD THIS
// import { Helmet } from "react-helmet-async";
// import { FaWhatsapp, FaPaw } from "react-icons/fa";

// const API_BASE =
//   process.env.NODE_ENV === "production"
//     ? process.env.REACT_APP_API_URL
//     : "http://localhost:5000";

// const EditorialBlogContent = ({ html }) => {
//   const blocks = useMemo(() => {
//     if (!html || typeof window === "undefined") return [];

//     const parser = new DOMParser();
//     const doc = parser.parseFromString(html, "text/html");
//     const nodes = Array.from(doc.body.childNodes).filter(
//       (n) => !(n.nodeType === Node.TEXT_NODE && !n.textContent.trim())
//     );

//     const parsedBlocks = [];
//     let i = 0;

//     while (i < nodes.length) {
//       const node = nodes[i];
//       const tag = node.nodeName.toLowerCase();

//       const nextNode = nodes[i + 1];
//       const nextTag = nextNode ? nextNode.nodeName.toLowerCase() : null;
//       const currentTextLen = (node.textContent || "").trim().length;
//       const nextTextLen = nextNode ? (nextNode.textContent || "").trim().length : 0;

//       // Two short paragraphs side-by-side as col-6 columns
//       if (
//         tag === "p" &&
//         nextTag === "p" &&
//         currentTextLen < 210 &&
//         nextTextLen < 210
//       ) {
//         parsedBlocks.push({
//           type: "paraPair",
//           leftHtml: node.innerHTML,
//           rightHtml: nextNode.innerHTML,
//         });
//         i += 2;
//         continue;
//       }

//       if (tag === "p") {
//         parsedBlocks.push({
//           type: "singlePara",
//           html: node.innerHTML,
//         });
//         i += 1;
//         continue;
//       }

//       if (tag === "ul" || tag === "ol") {
//         const items = Array.from(node.querySelectorAll("li")).map(
//           (li) => li.innerHTML
//         );
//         parsedBlocks.push({
//           type: "list",
//           items,
//         });
//         i += 1;
//         continue;
//       }

//       if (/^h[1-6]$/.test(tag)) {
//         parsedBlocks.push({
//           type: "heading",
//           tag,
//           html: node.innerHTML,
//         });
//         i += 1;
//         continue;
//       }

//       parsedBlocks.push({
//         type: "raw",
//         html: node.outerHTML || node.textContent,
//       });
//       i += 1;
//     }

//     return parsedBlocks;
//   }, [html]);

//   return (
//     <div className="mt-4 blog-content">
//       {blocks.map((block, idx) => {
//         if (block.type === "paraPair") {
//           return (
//             <Row key={idx} className="g-4 my-2 align-items-stretch">
//               <Col md={6} xs={12}>
//                 <div
//                   className="editorial-col-card"
//                   dangerouslySetInnerHTML={{ __html: block.leftHtml }}
//                 />
//               </Col>
//               <Col md={6} xs={12}>
//                 <div
//                   className="editorial-col-card editorial-col-card--warm"
//                   dangerouslySetInnerHTML={{ __html: block.rightHtml }}
//                 />
//               </Col>
//             </Row>
//           );
//         }

//         if (block.type === "singlePara") {
//           return (
//             <p
//               key={idx}
//               className="editorial-para"
//               dangerouslySetInnerHTML={{ __html: block.html }}
//             />
//           );
//         }

//         if (block.type === "list") {
//           return (
//             <div key={idx} className="editorial-list-panel my-4">
//               {block.items.map((itemHtml, liIdx) => (
//                 <div key={liIdx} className="editorial-list-row">
//                   <span className="editorial-icon-badge">
//                     <FaPaw />
//                   </span>
//                   <div
//                     className="editorial-list-text"
//                     dangerouslySetInnerHTML={{ __html: itemHtml }}
//                   />
//                 </div>
//               ))}
//             </div>
//           );
//         }

//         if (block.type === "heading") {
//           const HeadingTag = block.tag;
//           return (
//             <HeadingTag
//               key={idx}
//               className="editorial-heading"
//               dangerouslySetInnerHTML={{ __html: block.html }}
//             />
//           );
//         }

//         return (
//           <div
//             key={idx}
//             className="my-3"
//             dangerouslySetInnerHTML={{ __html: block.html }}
//           />
//         );
//       })}
//     </div>
//   );
// };

// const BlogDetail = () => {
//   const { slug } = useParams();
//   const [blog, setBlog] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [showGalleryModal, setShowGalleryModal] = useState(false);

//   const blogStyles = `
//   /* 1. Full-width hero banner */
//   .editorial-blog .editorial-banner {
//     width: 100% !important;
//     max-width: 100% !important;
//     height: 420px !important;
//     overflow: hidden !important;
//     position: relative !important;
//   }

//   .editorial-blog .editorial-banner-img {
//     width: 100% !important;
//     height: 100% !important;
//     object-fit: cover !important;
//     object-position: center 28% !important;
//     display: block !important;
//   }

//   /* 2. Page & floating card background */
//   .editorial-blog {
//     background-color: #f4f1ea !important;
//   }

//   .editorial-blog .editorial-sheet {
//     background-color: #ffffff !important;
//     border-radius: 18px !important;
//     padding: 32px 36px !important;
//     box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08) !important;
//     border: 1px solid #e7e2d8 !important;
//   }

//   /* 3. Readable text & colorful section headers */
//   .editorial-blog .blog-content,
//   .editorial-blog .editorial-para,
//   .editorial-blog .editorial-col-card,
//   .editorial-blog .editorial-list-text {
//     font-size: 16px !important;
//     line-height: 1.75 !important;
//     color: #1e293b !important;
//   }

//   .editorial-blog .editorial-heading {
//     color: #111827;
//     font-size: 1.05rem;
//     font-weight: 700;
//     margin-top: 1.5rem;
//     margin-bottom: 0.5rem;
//     background: #fff5f0;
//     padding: 8px 14px;
//     border-radius: 8px;
//     border-left: 3px solid #ff4e00;
//   }

//   .editorial-blog .editorial-col-card {
//     background-color: #f8fafc !important;
//     border: 1px solid #e2e8f0 !important;
//     border-radius: 12px !important;
//     padding: 16px 18px !important;
//     height: 100% !important;
//   }

//   .editorial-blog .editorial-col-card--warm {
//     background-color: #fff7ed !important;
//     border-color: #fed7aa !important;
//   }

//   /* 4. Fix paw icon + text alignment in checklist */
//   .editorial-blog .editorial-list-panel {
//     background-color: #fffbf5 !important;
//     border: 1px solid #fdba74 !important;
//     border-radius: 14px !important;
//     padding: 18px 22px !important;
//   }

//   .editorial-blog .editorial-list-row {
//     display: flex !important;
//     flex-direction: row !important;
//     align-items: flex-start !important;
//     gap: 12px !important;
//     padding: 8px 0 !important;
//   }

//   .editorial-blog .editorial-icon-badge {
//     display: inline-flex !important;
//     align-items: center !important;
//     justify-content: center !important;
//     min-width: 28px !important;
//     width: 28px !important;
//     height: 28px !important;
//     border-radius: 50% !important;
//     background-color: #ffedd5 !important;
//     color: #ea580c !important;
//     flex-shrink: 0 !important;
//   }

//   .editorial-blog .editorial-list-text {
//     flex: 1 !important;
//     min-width: 0 !important;
//   }

//   @media (max-width: 768px) {
//     .editorial-blog .editorial-banner {
//       height: 230px !important;
//     }

//     .editorial-blog .editorial-sheet {
//       padding: 20px 16px !important;
//     }
//   }
// `;


//   useEffect(() => {
//     const fetchBlog = async () => {
//       try {
//         const res = await fetch(`${API_BASE}/api/blog/slug/${slug}`);
//         const data = await res.json();

//         if (!data.success) {
//           setError("Blog not found");
//         } else {
//           setBlog(data.blog);
//         }
//       } catch (err) {
//         console.log(err);
//         setError("Something went wrong");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBlog();
//   }, [slug]);

//   if (loading)
//     return (
//       <div className="text-center py-5">
//         <Spinner animation="border" />
//       </div>
//     );

//   if (error)
//     return (
//       <Container className="py-5">
//         <Alert variant="danger">{error}</Alert>
//       </Container>
//     );

//   const disqusShortname = "pets-directory";
//   const disqusConfig = {
//     url: window.location.href,
//     identifier: blog?._id,
//     title: blog?.title,
//   };

//   return (
//     <>
//       <style>{blogStyles}</style>
//       <Helmet>
//         <title>{blog.metaTitle}</title>
//         <meta
//           name="description"
//           content={blog.metaDescription || blog.excerpt}
//         />
//         <meta
//           name="keywords"
//           content={
//             Array.isArray(blog.metaKeyword)
//               ? blog.metaKeyword.join(", ")
//               : ""
//           }
//         />
//       </Helmet>

//       <div className="blog-detail editorial-blog pb-5">
//         {/* Full-Width Hero Banner */}
//         <div className="banner-section editorial-banner">
//           {blog.bannerImage && (
//             <img
//               src={`${API_BASE}/${blog.bannerImage}`}
//               alt={blog.title}
//               className="editorial-banner-img"
//             />
//           )}
//           <div className="editorial-banner-scrim" />
//         </div>

//         <Container className="editorial-container">
//           <Row>
//             <Col md={12}>
//               <div className="editorial-sheet mt-5">
//                 {/* Title + WhatsApp */}
//                 <div
//                   className="title-section editorial-header"
//                   style={{
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "space-between",
//                     gap: "16px",
//                     flexWrap: "wrap",
//                   }}
//                 >
//                   <h1 className="editorial-title fw-bold text-dark mb-3">{blog.title}</h1>
//                   <div className="whatsapp-sec" style={{ width: "300px" }}>
//                     <a
//                       href="https://wa.me/918870223852"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="sidebar-whatsapp-link"
//                       onClick={() => {
//                         if (
//                           typeof window !== "undefined" &&
//                           typeof window.gtag === "function"
//                         ) {
//                           window.gtag("event", "whatsapp_click", {
//                             button_location: "blog",
//                           });
//                         }
//                       }}
//                     >
//                       <div className="sidebar-whatsapp">
//                         <FaWhatsapp className="whatsapp-icon" />
//                         <span>Chat with us on WhatsApp</span>
//                       </div>
//                     </a>
//                   </div>
//                 </div>

//                 {/* Category */}
//                 <div className="listing-category mt-2">
//                   {blog.category?.length > 0 &&
//                     blog.category.map((c, idx) => (
//                       <span
//                         key={c._id || idx}
//                         className="service-tag tag-blue editorial-pill"
//                       >
//                         {c.categoryName}
//                       </span>
//                     ))}
//                 </div>

//                 {/* Main Content */}
//                 <EditorialBlogContent html={blog.content} />

//                 {/* Gallery */}
//                 {blog.contentImage?.length > 0 && (
//                   <div className="listing-gallery mt-4">
//                     <Row>
//                       <Col md={4} sm={6} xs={12} className="mb-3">
//                         <div
//                           className="gallery-item editorial-gallery-card"
//                           onClick={() => setShowGalleryModal(true)}
//                         >
//                           <img
//                             src={`${API_BASE}/${blog.contentImage}`}
//                             alt={`${blog.title}`}
//                             className="gallery-img"
//                           />
//                         </div>
//                       </Col>
//                     </Row>
//                   </div>
//                 )}
//               </div>

//               <Modal
//                 show={showGalleryModal}
//                 onHide={() => setShowGalleryModal(false)}
//                 centered
//                 size="lg"
//               >
//                 <Modal.Body className="p-0">
//                   <img
//                     src={`${API_BASE}/${blog.contentImage}`}
//                     alt="Gallery preview"
//                     className="w-100"
//                     style={{ maxHeight: "80vh", objectFit: "contain" }}
//                   />
//                 </Modal.Body>
//               </Modal>
//             </Col>
//           </Row>
//         </Container>
//       </div>
//     </>
//   );
// };

// export default BlogDetail;


// without parapair
import React, { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Container, Row, Col, Spinner, Alert, Modal } from "react-bootstrap";
import { DiscussionEmbed } from "disqus-react"; // <-- ADD THIS
import { Helmet } from "react-helmet-async";
import { FaWhatsapp, FaPaw, FaChevronRight } from "react-icons/fa";

const API_BASE =
  process.env.NODE_ENV === "production"
    ? process.env.REACT_APP_API_URL
    : "http://localhost:5000";

const blogStyles = `
  /* 1. Page & full-width hero banner */
  .editorial-blog {
    background-color: #f4f1ea !important;
    min-height: 100vh;
  }

  .editorial-blog .editorial-banner {
    width: 100% !important;
    max-width: 100% !important;
    height: 420px !important;
    overflow: hidden !important;
    position: relative !important;
    background-color: #1c1917 !important;
  }

  .editorial-blog .editorial-banner-img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    object-position: center 28% !important;
    display: block !important;
  }

  /* Breadcrumb section */
  .editorial-blog .editorial-breadcrumb-wrap {
    margin-top: 18px;
    margin-bottom: 12px;
    position: relative;
    z-index: 2;
  }

  .editorial-blog .editorial-breadcrumb {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    list-style: none;
    margin: 0;
    padding: 10px 18px;
    background-color: #ffffff !important;
    border: 1px solid #e7e2d8 !important;
    border-radius: 12px !important;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.04) !important;
    font-size: 14.5px !important;
  }

  .editorial-blog .editorial-breadcrumb-link {
    color: #ea580c !important;
    text-decoration: none !important;
    font-weight: 600;
  }

  .editorial-blog .editorial-breadcrumb-link:hover {
    text-decoration: underline !important;
  }

  .editorial-blog .editorial-breadcrumb-sep {
    color: #9ca3af;
    font-size: 11px;
    display: inline-flex;
    align-items: center;
  }

  .editorial-blog .editorial-breadcrumb-current {
    color: #4b5563;
    font-weight: 500;
  }

  /* 2. Floating card background */
  .editorial-blog .editorial-container {
    
    position: relative;
    z-index: 2;
  }

  .editorial-blog .editorial-sheet {
    background-color: #ffffff !important;
    border-radius: 18px !important;
    padding: 32px 36px !important;
    box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08) !important;
    border: 1px solid #e7e2d8 !important;
  }

  .editorial-blog .editorial-title {
    font-size: 2rem !important;
    font-weight: 800 !important;
    color: #0f172a !important;
  }

  /* 3. Readable text & colorful section headers */
  .editorial-blog .blog-content,
  .editorial-blog .editorial-para,
  .editorial-blog .editorial-list-text {
    font-size: 16.5px !important;
    line-height: 1.8 !important;
    color: #292524 !important;
  }

  .editorial-blog .editorial-para {
    margin-bottom: 16px !important;
  }
  .editorial-blog h3.editorial-heading {
    color: #111827;
    font-size: 1.05rem !important;
    font-weight: 700;
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
    background: #fff5f0;
    padding: 8px 14px;
    border-radius: 8px !important;
    border-left: 3px solid #ff4e00;
  }
  .editorial-blog .editorial-heading, .editorial-blog h2.editorial-heading  {
    background-color: #fff7ed !important;
    border-left: 4px solid #ea580c !important;
    padding: 10px 14px !important;
    border-radius: 0 8px 8px 0 !important;
    margin-top: 28px !important;
    margin-bottom: 14px !important;
    font-weight: 700 !important;
    font-size: 1.35rem !important;
    color: #0f172a !important;
  }

  /* 4. Paw icon checklist styling */
  .editorial-blog .editorial-list-panel {
    background-color: #fffbf5 !important;
    border: 1px solid #fdba74 !important;
    border-radius: 14px !important;
    padding: 18px 22px !important;
  }

  .editorial-blog .editorial-list-row {
    display: flex !important;
    flex-direction: row !important;
    align-items: flex-start !important;
    gap: 12px !important;
    padding: 8px 0 !important;
    border-bottom: 1px dashed rgba(234, 88, 12, 0.2);
  }

  .editorial-blog .editorial-list-row:last-child {
    border-bottom: none;
    padding-bottom: 0 !important;
  }

  .editorial-blog .editorial-icon-badge {
    display: inline-flex !important;
    align-items: center !important;
    justify-content: center !important;
    min-width: 28px !important;
    width: 28px !important;
    height: 28px !important;
    border-radius: 50% !important;
    background-color: #ffedd5 !important;
    color: #ea580c !important;
    flex-shrink: 0 !important;
    margin-top: 3px !important;
  }

  .editorial-blog .editorial-list-text {
    flex: 1 !important;
    min-width: 0 !important;
  }

  .editorial-blog .gallery-item {
    cursor: pointer;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid #e7e2d8;
  }

  .editorial-blog .gallery-img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 768px) {
    .editorial-blog .editorial-banner {
      height: 230px !important;
    }

    .editorial-blog .editorial-container {
      margin-top: 12px;
    }

    .editorial-blog .editorial-sheet {
      padding: 20px 16px !important;
    }

    .editorial-blog .editorial-title {
      font-size: 1.55rem !important;
    }
  }
`;

const EditorialBlogContent = ({ html }) => {
  const blocks = useMemo(() => {
    if (!html || typeof window === "undefined") return [];

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");
    const nodes = Array.from(doc.body.childNodes).filter(
      (n) => !(n.nodeType === Node.TEXT_NODE && !n.textContent.trim())
    );

    const parsedBlocks = [];

    for (const node of nodes) {
      const tag = node.nodeName.toLowerCase();

      if (tag === "p") {
        parsedBlocks.push({
          type: "para",
          html: node.innerHTML,
        });
      } else if (tag === "ul" || tag === "ol") {
        const items = Array.from(node.querySelectorAll("li")).map(
          (li) => li.innerHTML
        );
        parsedBlocks.push({
          type: "list",
          items,
        });
      } else if (/^h[1-6]$/.test(tag)) {
        parsedBlocks.push({
          type: "heading",
          tag,
          html: node.innerHTML,
        });
      } else {
        parsedBlocks.push({
          type: "raw",
          html: node.outerHTML || node.textContent,
        });
      }
    }

    return parsedBlocks;
  }, [html]);

  return (
    <div className="mt-4 blog-content">
      {blocks.map((block, idx) => {
        if (block.type === "para") {
          return (
            <p
              key={idx}
              className="editorial-para"
              dangerouslySetInnerHTML={{ __html: block.html }}
            />
          );
        }

        if (block.type === "list") {
          return (
            <div key={idx} className="editorial-list-panel my-4">
              {block.items.map((itemHtml, liIdx) => (
                <div key={liIdx} className="editorial-list-row">
                  <span className="editorial-icon-badge">
                    <FaPaw />
                  </span>
                  <div
                    className="editorial-list-text"
                    dangerouslySetInnerHTML={{ __html: itemHtml }}
                  />
                </div>
              ))}
            </div>
          );
        }

        if (block.type === "heading") {
          const HeadingTag = block.tag;
          return (
            <HeadingTag
              key={idx}
              className="editorial-heading"
              dangerouslySetInnerHTML={{ __html: block.html }}
            />
          );
        }

        return (
          <div
            key={idx}
            className="my-3"
            dangerouslySetInnerHTML={{ __html: block.html }}
          />
        );
      })}
    </div>
  );
};

const BlogDetail = () => {
  // const { id } = useParams();
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        // const res = await fetch(`${API_BASE}/api/blog/${id}`);
        const res = await fetch(`${API_BASE}/api/blog/slug/${slug}`);
        const data = await res.json();

        if (!data.success) {
          setError("Blog not found");
        } else {
          setBlog(data.blog);
        }
      } catch (err) {
        console.log(err);
        setError("Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading)
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );

  if (error)
    return (
      <Container className="py-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );

  // ---------------------------- DISQUS CONFIG ----------------------------
  const disqusShortname = "pets-directory";
  const disqusConfig = {
    url: window.location.href,
    identifier: blog?._id,
    title: blog?.title,
  };
  // -----------------------------------------------------------------------

  return (
    <>
      <style>{blogStyles}</style>
      <Helmet>
        <title>{blog.metaTitle}</title>

        <meta
          name="description"
          content={blog.metaDescription || blog.excerpt}
        />

        <meta
          name="keywords"
          content={
            Array.isArray(blog.metaKeyword)
              ? blog.metaKeyword.join(", ")
              : ""
          }
        />
      </Helmet>

      <div className="blog-detail editorial-blog pb-5">
        {/* Full-Width Banner */}
        <div className="banner-section editorial-banner">
          {blog.bannerImage && (
            <img
              src={`${API_BASE}/${blog.bannerImage}`}
              alt={blog.title}
              className="img-responsive editorial-banner-img"
            />
          )}
        </div>

        {/* Breadcrumb Section Before Main Container */}
        <div className="editorial-breadcrumb-wrap mt-5">
          <Container>
            <nav aria-label="breadcrumb">
              <ol className="editorial-breadcrumb">
                <li>
                  <Link to="/" className="editorial-breadcrumb-link">
                    Home
                  </Link>
                </li>
                <li className="editorial-breadcrumb-sep" aria-hidden="true">
                  <FaChevronRight/>
                </li>
                <li>
                  <Link to="/blog" className="editorial-breadcrumb-link">
                    Blog
                  </Link>
                </li>
                <li className="editorial-breadcrumb-sep" aria-hidden="true">
                  <FaChevronRight />
                </li>
                <li className="editorial-breadcrumb-current" aria-current="page">
                  {blog.title}
                </li>
              </ol>
            </nav>
          </Container>
        </div>

        <Container className="editorial-container mt-2">
          <Row className="">
            <Col md={12}>
              <div className="editorial-sheet">
                {/* Title */}
                <div
                  className="title-section"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <h1 className="editorial-title mb-2">{blog.title}</h1>
                  <div className="whatsapp-sec" style={{ width: "300px" }}>
                    <a
                      href="https://wa.me/918870223852"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sidebar-whatsapp-link"
                      onClick={() => {
                        if (
                          typeof window !== "undefined" &&
                          typeof window.gtag === "function"
                        ) {
                          window.gtag("event", "whatsapp_click", {
                            button_location: "blog",
                          });
                        }
                      }}
                    >
                      <div className="sidebar-whatsapp">
                        <FaWhatsapp className="whatsapp-icon" />
                        <span>Chat with us on WhatsApp</span>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Category */}
                <div className="listing-category">
                  {blog.category?.length > 0 &&
                    blog.category.map((c, idx) => (
                      <span
                        key={c._id || idx}
                        className="service-tag tag-blue"
                      >
                        {c.categoryName}
                      </span>
                    ))}
                </div>

                {/* Main Content */}
                <EditorialBlogContent html={blog.content} />

                {/* Excerpt */}
                {/* <h5 className="mt-4 text-secondary">{blog.excerpt}</h5> */}
                {blog.contentImage?.length > 0 && (
                  <div className="listing-gallery mt-4">
                    <Row>
                      <Col md={4} sm={6} xs={12} className="mb-3">
                        <div
                          className="gallery-item"
                          onClick={() => {
                            setShowGalleryModal(true);
                          }}
                        >
                          <img
                            src={`${API_BASE}/${blog.contentImage}`}
                            alt={`${blog.title}`}
                            className="gallery-img"
                          />
                        </div>
                      </Col>
                    </Row>
                  </div>
                )}
              </div>

              <Modal
                show={showGalleryModal}
                onHide={() => setShowGalleryModal(false)}
                centered
                size="lg"
              >
                <Modal.Body className="p-0">
                  <img
                    src={`${API_BASE}/${blog.contentImage}`}
                    alt="Gallery preview"
                    className="w-100"
                    style={{ maxHeight: "80vh", objectFit: "contain" }}
                  />
                </Modal.Body>
              </Modal>
            </Col>

            {/* <Col md={4}>
              <a
                href="https://wa.me/918870223852"
                target="_blank"
                rel="noopener noreferrer"
                className="sidebar-whatsapp-link"
              >
                <div className="sidebar-whatsapp">
                  <FaWhatsapp className="whatsapp-icon" />
                  <span>Chat with us on WhatsApp</span>
                </div>
              </a>
              ---------------- DISQUS COMMENT BOX ----------------
              <div className=" bg-grey p-5">
                <DiscussionEmbed shortname={disqusShortname} config={disqusConfig} />
              </div>
              -----------------------------------------------------
            </Col> */}
          </Row>
        </Container>
      </div>
    </>
  );
};

export default BlogDetail;
