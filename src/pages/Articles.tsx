import Footer from "../components/Footer";
import Header from "../components/Header";

import "../styles/Articles.css";
import ArticleCard from "../components/ArticleCard";

export default function Articles() {
  return (
    <div id="articles-page">
      <Header />

      <div className="title-text">
        <h1>Articles</h1>
        <p>
          This page serves as a spot to self-publish my miscellaneous articles,
          blogs, papers, etc.
        </p>
      </div>

      <div className="card-container">
        <ArticleCard
          title={"Franklin"}
          date={"February 2024"}
          description={
            "An overview of how my self-balancing robot, Franklin, was designed, fabricated, and trained. I go into depth about the Onshape model, my KiCAD PCB, and more."
          }
          link={"articles/franklin"}
        />
        <ArticleCard
          title={"Navier-2D"}
          date={"May 2025"}
          description={
            "Introductory explanation of solving the Navier-Stokes equation in 2D for a non-compressible Newtonian fluid using finite differences."
          }
          link={"articles/navier-2d"}
        />
        <ArticleCard
          title={"Automation and the Commodification of Labor"}
          date={"August 2026"}
          description={
            "An essay on how automation threatens a system that treats human labor as a commodity, and how to approach such a reality."
          }
          link={"/automation-and-the-commodification-of-labor.pdf"}
          newTab
        />
        <ArticleCard
          title={"Battery Pack Conjugate Heat Transfer"}
          date={"December 2026"}
          description={
            "A project for my CFD class at Georgia Tech: a COMSOL study of how well forced air cools a small battery pack, and how the heat transfer coefficient changes with inlet velocity."
          }
          link={"/battery-pack-conjugate-heat-transfer.pdf"}
          newTab
        />
      </div>

      <Footer />
    </div>
  );
}
