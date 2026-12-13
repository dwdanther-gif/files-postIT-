import { describe, it, expect } from "vitest";
import { render,screen } from "@testing-library/react";
import About from "../Components/About";
import React from "react"; 
describe("About",()=>{
    it("it should render the About content",()=>{
        render(<About/>)
     const aboutElement = screen.getByRole('heading', {level: 1})
     expect(aboutElement).toBeDefined();
    });
    it("it should the about text",()=>{
        render(<About/>)
     const text=screen.queryByText(/about/i);
     expect(text).toBeDefined();
    });
    it("it should the about image",()=>{
        render(<About/>)
     const img=screen.getByAltText('devimage');
     expect(img).toBeTruthy();
    });
})


