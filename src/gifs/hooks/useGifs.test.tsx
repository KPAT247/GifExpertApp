import { act, renderHook } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useGifs } from "./useGifs";

describe('useGifs', () => {
        test('should return default values and methods', () => {
            const {result} = renderHook(() => useGifs() );

            expect(result.current.gifs).toStrictEqual([]);
            expect(result.current.previousTerms).toStrictEqual([]);

            expect(typeof result.current.handleTermClicked).toBe('function');
            expect(typeof result.current.handleSearch).toBe('function');
        });

    test('should return a list of gifs', async() => {
        const {result} = renderHook(() => useGifs());

        await act(async() => {
            await result.current.handleSearch('goku');
        });

        expect(result.current.gifs.length).toBe(10);

    });

    test('should return a list of gifs when handleTermClicked is call', async () => {
        const {result} = renderHook(() => useGifs());

        await act(async() => {
            await result.current.handleTermClicked('goku');
        });

        expect(result.current.gifs.length).toBe(10);

    });
});